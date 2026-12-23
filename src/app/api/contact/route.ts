import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  getBudgetLabel,
  getProjectTypeLabel,
  validateContactPayload,
  type ContactPayload,
} from "@/data/contact";
import { formatReference } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;

type RateEntry = { count: number; resetAt: number };

const globalWithRate = globalThis as unknown as {
  __creativeLabContactRate?: Map<string, RateEntry>;
};

function getRateStore(): Map<string, RateEntry> {
  if (!globalWithRate.__creativeLabContactRate) {
    globalWithRate.__creativeLabContactRate = new Map();
  }
  return globalWithRate.__creativeLabContactRate;
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(key: string): boolean {
  const store = getRateStore();
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function cleanLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function buildPlainText(payload: ContactPayload, reference: string): string {
  const lines = [
    "Nouvelle demande de projet — Creative Lab",
    `Référence : ${reference}`,
    "",
    `Nom : ${payload.name}`,
    `E-mail : ${payload.email}`,
    `Entreprise : ${payload.company || "Non renseignée"}`,
    `Type de projet : ${getProjectTypeLabel(payload.projectType)}`,
    `Budget indicatif : ${getBudgetLabel(payload.budget)}`,
    "",
    "Message :",
    payload.message,
    "",
    `Consentement : ${payload.consent ? "oui" : "non"}`,
    `Reçu le : ${new Date().toISOString()}`,
  ];
  return lines.join("\n");
}

async function deliverByResend(payload: ContactPayload, reference: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) throw new Error("resend_not_configured");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean),
      reply_to: payload.email,
      subject: cleanLine(`[Creative Lab] Nouvelle demande — ${payload.name} (${reference})`),
      text: buildPlainText(payload, reference),
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`resend_http_${response.status}`);
  }
}

async function deliverByWebhook(payload: ContactPayload, reference: string): Promise<void> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) throw new Error("webhook_not_configured");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "creative-lab-site",
      reference,
      submittedAt: new Date().toISOString(),
      name: payload.name,
      email: payload.email,
      company: payload.company ?? null,
      projectType: getProjectTypeLabel(payload.projectType),
      projectTypeValue: payload.projectType,
      budget: getBudgetLabel(payload.budget),
      budgetValue: payload.budget,
      message: payload.message,
      consent: payload.consent,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`webhook_http_${response.status}`);
  }
}

async function deliverByDiscord(payload: ContactPayload, reference: string): Promise<void> {
  const url = process.env.CONTACT_DISCORD_WEBHOOK_URL;
  if (!url) throw new Error("discord_not_configured");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "Creative Lab — Site",
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: "Nouvelle demande de projet",
          color: 0x155eef,
          timestamp: new Date().toISOString(),
          footer: { text: `Référence ${reference}` },
          fields: [
            { name: "Nom", value: cleanLine(payload.name).slice(0, 200), inline: true },
            { name: "E-mail", value: payload.email.slice(0, 200), inline: true },
            {
              name: "Entreprise",
              value: (payload.company ? cleanLine(payload.company) : "Non renseignée").slice(0, 200),
              inline: true,
            },
            {
              name: "Type de projet",
              value: getProjectTypeLabel(payload.projectType),
              inline: true,
            },
            { name: "Budget indicatif", value: getBudgetLabel(payload.budget), inline: true },
            {
              name: "Message",
              value: payload.message.slice(0, 1000) + (payload.message.length > 1000 ? "…" : ""),
            },
          ],
        },
      ],
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`discord_http_${response.status}`);
  }
}

const TELEGRAM_MAX_LENGTH = 4096;

function escapeTelegramHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function sendTelegramMessage(token: string, chatId: string, html: string): Promise<void> {
  let response: Response;
  try {
    response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    // L'adresse contient le jeton du bot : l'erreur d'origine ne doit jamais finir dans les journaux.
    throw new Error("telegram_unreachable");
  }

  if (!response.ok) {
    throw new Error(`telegram_http_${response.status}`);
  }
}

async function deliverByTelegram(payload: ContactPayload, reference: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) throw new Error("telegram_not_configured");

  const field = (label: string, value: string) =>
    `<b>${label} :</b> ${escapeTelegramHtml(cleanLine(value))}`;

  const summary = [
    "<b>Nouvelle demande de projet</b>",
    "",
    field("Nom", payload.name),
    field("E-mail", payload.email),
    field("Entreprise", payload.company || "Non renseignée"),
    field("Type de projet", getProjectTypeLabel(payload.projectType)),
    field("Budget indicatif", getBudgetLabel(payload.budget)),
    field("Référence", reference),
  ].join("\n");
  const message = escapeTelegramHtml(payload.message);
  const full = `${summary}\n\n<b>Message :</b>\n${message}`;

  // Un message Telegram est limité à 4096 caractères : une longue demande part en deux
  // messages, pour ne jamais couper le texte du client.
  if (full.length <= TELEGRAM_MAX_LENGTH) {
    await sendTelegramMessage(token, chatId, full);
    return;
  }
  await sendTelegramMessage(token, chatId, `${summary}\n\n<b>Message :</b> voir ci-dessous`);
  await sendTelegramMessage(token, chatId, message);
}

async function deliverToLocalFile(payload: ContactPayload, reference: string): Promise<void> {
  const directory = path.join(process.cwd(), ".data");
  const file = path.join(directory, "contact-submissions.jsonl");
  const record = {
    reference,
    submittedAt: new Date().toISOString(),
    ...payload,
    website: undefined,
  };
  await fs.mkdir(directory, { recursive: true });
  await fs.appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Votre message est trop volumineux." },
      { status: 413 },
    );
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Trop de demandes envoyées en peu de temps. Merci de réessayer dans quelques minutes ou de nous écrire directement.",
      },
      { status: 429 },
    );
  }

  let rawBody: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Votre message est trop volumineux." },
        { status: 413 },
      );
    }
    rawBody = JSON.parse(text);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Requête invalide. Merci de réessayer." },
      { status: 400 },
    );
  }

  const { data, errors } = validateContactPayload(rawBody);

  if (!data) {
    return NextResponse.json(
      { ok: false, message: "Certains champs doivent être corrigés.", errors: errors ?? {} },
      { status: 422 },
    );
  }

  const reference = formatReference("CL");

  // Champ piège : un robot l'a rempli. On simule un succès sans rien enregistrer.
  if (data.website) {
    return NextResponse.json({ ok: true, reference });
  }

  // On ne conserve jamais le champ piège dans les enregistrements.
  const payload: ContactPayload = { ...data, website: undefined };

  const channels: { name: string; run: () => Promise<void> }[] = [];
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL) {
    channels.push({ name: "resend", run: () => deliverByResend(payload, reference) });
  }
  if (process.env.CONTACT_WEBHOOK_URL) {
    channels.push({ name: "webhook", run: () => deliverByWebhook(payload, reference) });
  }
  // Telegram remplace Discord : dès qu'il est configuré, Discord n'est plus utilisé.
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    channels.push({ name: "telegram", run: () => deliverByTelegram(payload, reference) });
  } else if (process.env.CONTACT_DISCORD_WEBHOOK_URL) {
    channels.push({ name: "discord", run: () => deliverByDiscord(payload, reference) });
  }

  if (channels.length === 0) {
    try {
      await deliverToLocalFile(payload, reference);
      return NextResponse.json({ ok: true, reference });
    } catch (error) {
      console.error(
        `[contact] Échec de l'enregistrement local (${reference}) :`,
        error instanceof Error ? error.message : "erreur inconnue",
      );
      return NextResponse.json(
        {
          ok: false,
          message:
            "Votre demande n'a pas pu être enregistrée pour le moment. Merci de réessayer dans un instant.",
        },
        { status: 503 },
      );
    }
  }

  const results = await Promise.allSettled(channels.map((channel) => channel.run()));
  const successes = results.filter((result) => result.status === "fulfilled").length;

  if (successes === 0) {
    const failures = results
      .map((result, index) =>
        result.status === "rejected"
          ? `${channels[index].name}: ${result.reason instanceof Error ? result.reason.message : "error"}`
          : null,
      )
      .filter(Boolean)
      .join(", ");
    console.error(`[contact] Échec d'envoi (${reference}) — ${failures}`);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Votre demande n'a pas pu être envoyée pour le moment. Merci de réessayer dans quelques instants.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, reference });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Méthode non autorisée." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
