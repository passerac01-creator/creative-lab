// Trouve l'identifiant de conversation (TELEGRAM_CHAT_ID) du bot Telegram qui reçoit
// les demandes du formulaire, puis envoie un message d'essai.
// Usage : node scripts/telegram-setup.mjs
// Le jeton est saisi masqué. Il n'est ni affiché, ni enregistré.
import readline from "node:readline/promises";
import { Writable } from "node:stream";

if (!process.stdin.isTTY) {
  console.error("Lancez ce script dans un terminal : node scripts/telegram-setup.mjs");
  process.exit(1);
}

let muted = false;
const output = new Writable({
  write(chunk, encoding, done) {
    if (!muted) process.stdout.write(chunk, encoding);
    done();
  },
});
const rl = readline.createInterface({ input: process.stdin, output, terminal: true });
rl.on("SIGINT", () => {
  console.log("\nArrêté.");
  process.exit(1);
});

async function askSecret(question) {
  process.stdout.write(question);
  muted = true;
  const value = await rl.question("");
  muted = false;
  process.stdout.write("\n");
  return value.trim();
}

let token = "";
async function call(method, body = {}) {
  let response;
  try {
    response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(40_000),
    });
  } catch {
    throw new Error("Telegram ne répond pas. Vérifiez la connexion Internet.");
  }
  const data = await response.json().catch(() => ({}));
  if (!data.ok) throw new Error(data.description || `erreur ${response.status}`);
  return data.result;
}

async function main() {
  token = await askSecret("Collez le jeton de BotFather, puis Entrée (rien ne s'affiche, c'est normal) : ");
  if (!/^\d+:[\w-]{30,}$/.test(token)) {
    throw new Error("Ce texte ne ressemble pas à un jeton BotFather (exemple de forme : 123456789:AAE...).");
  }

  const bot = await call("getMe").catch((error) => {
    throw new Error(`Telegram refuse ce jeton (${error.message}).`);
  });
  console.log(`\nBot trouvé : @${bot.username}`);
  console.log(`Ouvrez https://t.me/${bot.username} dans Telegram, appuyez sur Démarrer, puis envoyez « bonjour ».`);
  console.log("J'attends votre message...");

  const refused = new Set();
  const deadline = Date.now() + 10 * 60_000;
  let offset;
  while (Date.now() < deadline) {
    const updates = await call("getUpdates", { offset, timeout: 25 });
    for (const update of updates) {
      offset = update.update_id + 1;
      const chat = (update.message ?? update.channel_post ?? update.my_chat_member)?.chat;
      if (!chat || refused.has(chat.id)) continue;

      const name =
        chat.title ||
        [chat.first_name, chat.last_name].filter(Boolean).join(" ") + (chat.username ? ` (@${chat.username})` : "");
      const answer = await rl.question(`\nMessage reçu de : ${name}. Est-ce bien vous ? (o/n) `);
      if (!/^o/i.test(answer.trim())) {
        refused.add(chat.id);
        console.log("Ignoré. J'attends un autre message...");
        continue;
      }

      await call("sendMessage", {
        chat_id: chat.id,
        text: "Creative Lab : ce bot est prêt à recevoir les demandes du site.",
      });
      console.log("\nMessage d'essai envoyé dans Telegram.");
      console.log(`\nTELEGRAM_CHAT_ID = ${chat.id}\n`);
      console.log("Ajoutez cette valeur et le jeton (TELEGRAM_BOT_TOKEN) dans Vercel.");
      return;
    }
  }
  throw new Error("Aucun message reçu en 10 minutes. Relancez le script.");
}

try {
  await main();
} catch (error) {
  console.error(`\nÉchec : ${error.message}`);
  process.exitCode = 1;
} finally {
  rl.close();
}
