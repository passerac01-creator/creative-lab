"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { buttonIconStyles, buttonStyles } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";
import {
  budgetOptions,
  projectTypeOptions,
  projectTypeValues,
  validateContactPayload,
  type ContactFieldErrors,
} from "@/data/contact";
import { siteConfig } from "@/data/site";
import { cn, formatReference } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
  consent: boolean;
  website: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const BASE_INPUT =
  "mt-2 w-full rounded-xl border bg-[var(--field-bg)] px-4 text-[0.9375rem] text-navy placeholder:text-navy/60 transition-[border-color,background-color] duration-200 focus:border-navy focus:bg-[var(--field-bg-focus)] aria-[invalid=true]:border-[#b3261e] aria-[invalid=true]:bg-[#fdf4f3]";

const ERROR_TEXT = "mt-1.5 text-[0.75rem] leading-snug text-[#a3231b]";

function initialForm(type = ""): FormState {
  return {
    name: "",
    email: "",
    company: "",
    projectType: projectTypeValues.includes(type) ? type : "",
    budget: "",
    message: "",
    consent: false,
    website: "",
  };
}

export function ContactFormSkeleton() {
  return (
    <div className="rounded-[2rem] bg-paper p-6 text-navy sm:p-8 lg:p-10" aria-hidden="true">
      <div className="h-3 w-28 animate-pulse rounded-full bg-navy/10" />
      <div className="mt-4 h-9 w-3/4 animate-pulse rounded-lg bg-navy/10" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="h-[4.75rem] animate-pulse rounded-xl bg-navy/[0.06]" />
        <div className="h-[4.75rem] animate-pulse rounded-xl bg-navy/[0.06]" />
        <div className="h-[4.75rem] animate-pulse rounded-xl bg-navy/[0.06]" />
        <div className="h-[4.75rem] animate-pulse rounded-xl bg-navy/[0.06]" />
      </div>
      <div className="mt-5 h-[4.75rem] animate-pulse rounded-xl bg-navy/[0.06]" />
      <div className="mt-5 h-40 animate-pulse rounded-xl bg-navy/[0.06]" />
      <div className="mt-7 h-14 animate-pulse rounded-full bg-navy/15" />
    </div>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedType = searchParams.get("type") ?? "";

  const [form, setForm] = useState<FormState>(() => initialForm(requestedType));
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const errorCount = Object.keys(errors).length;

  const clearFieldError = (field: keyof ContactFieldErrors) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (serverError) setServerError("");
    if (status === "error") setStatus("idle");
  };

  const handleChange =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const target = event.target;
      const value =
        target instanceof HTMLInputElement && target.type === "checkbox"
          ? target.checked
          : target.value;
      setForm((current) => ({ ...current, [field]: value }));
      if (field !== "website" && field !== "company") {
        clearFieldError(field as keyof ContactFieldErrors);
      } else if (field === "company") {
        clearFieldError("company");
      }
    };

  const focusField = (field: string) => {
    window.requestAnimationFrame(() => {
      const element = formRef.current?.querySelector<HTMLElement>(
        `[name="${field === "consent" ? "consent" : field}"]`,
      );
      element?.focus({ preventScroll: false });
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    setServerError("");

    const { errors: found } = validateContactPayload({
      ...form,
      company: form.company,
    });

    if (found) {
      setErrors(found);
      setStatus("idle");
      const firstField = Object.keys(found)[0] ?? "name";
      focusField(firstField);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            reference?: string;
            message?: string;
            errors?: ContactFieldErrors;
          }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
          const firstField = Object.keys(data.errors)[0];
          if (firstField) focusField(firstField);
        }
        setServerError(
          data?.message ||
            "Votre demande n'a pas pu être envoyée. Vérifiez votre connexion puis réessayez.",
        );
        setStatus("error");
        return;
      }

      setReference(data.reference || formatReference("CL"));
      setSubmitted({ name: form.name.trim().split(/\s+/)[0] || "", email: form.email });
      setStatus("success");
      window.setTimeout(() => successRef.current?.focus({ preventScroll: true }), 120);
    } catch {
      setServerError(
        "Impossible de joindre le serveur pour le moment. Vérifiez votre connexion puis réessayez — ou écrivez-nous via les autres moyens de contact.",
      );
      setStatus("error");
    }
  };

  const resetForm = () => {
    setForm(initialForm(requestedType));
    setErrors({});
    setServerError("");
    setReference("");
    setSubmitted(null);
    setStatus("idle");
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 80);
  };

  return (
    <div className="contact-form-card on-light relative rounded-[2rem] bg-paper p-6 text-navy shadow-[0_2.5rem_6rem_rgba(0,0,0,0.35)] sm:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-lime/30 blur-[80px]"
        aria-hidden="true"
      />

      {status === "success" && submitted ? (
        <div role="status" aria-live="polite" className="relative flex min-h-[36rem] flex-col justify-center">
          <span className="grid size-16 place-items-center rounded-full bg-lime text-on-accent shadow-[0_1rem_2.5rem_rgba(8,11,10,0.25)]">
            <Icon name="check" size={28} strokeWidth={2.2} />
          </span>
          <p className="eyebrow mt-7 text-navy/70">
            <span className="eyebrow-line" />
            Demande enregistrée — {reference}
          </p>
          <h2
            ref={successRef}
            tabIndex={-1}
            className="mt-4 text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.05em] focus:outline-none"
          >
            Merci {submitted.name}.{" "}
            <span className="serif-accent text-navy/65">Message bien reçu.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[1rem] leading-[1.75] text-navy/68">
            Votre demande a bien été enregistrée. Nous revenons vers vous{" "}
            {siteConfig.responseTime}, à l&apos;adresse{" "}
            <span className="font-medium text-navy">{submitted.email}</span>.
          </p>

          <div className="mt-7 rounded-[1.4rem] border border-navy/10 bg-navy/[0.035] p-5 sm:p-6">
            <p className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.13em] text-navy/70">
              Et maintenant&nbsp;?
            </p>
            <ol className="mt-4 space-y-3.5">
              {[
                "Nous étudions votre demande et préparons les bonnes questions.",
                "Nous vous proposons un premier échange, par visio ou par écrit.",
                "Vous recevez une proposition claire : périmètre, délais et budget.",
              ].map((item, index) => (
                <li key={item} className="flex items-start gap-3 text-[0.9rem] leading-snug text-navy/75">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime font-mono text-[0.625rem] text-on-accent">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="button" onClick={resetForm} className={buttonStyles("lime", "md")}>
              Envoyer une autre demande
              <span className={buttonIconStyles("lime", "md")} aria-hidden="true">
                <Icon name="arrow-right" size={17} />
              </span>
            </button>
            <Link
              href="/realisations"
              className="link-underline link-arrow inline-flex items-center gap-1.5 text-sm font-medium text-navy/75 hover:text-navy"
            >
              Explorer nos réalisations
              <Icon name="arrow-up-right" size={15} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="eyebrow text-navy/70">
                <span className="eyebrow-line" />
                Demande de devis
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.35rem)] font-medium leading-[1.04] tracking-[-0.048em]">
                Parlez-nous de votre projet.
              </h2>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-navy/12 bg-navy/[0.04] px-3 py-1.5 font-mono text-[0.5625rem] font-medium uppercase tracking-[0.09em] text-navy/72">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
              </span>
              Réponse {siteConfig.responseTime}
            </span>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-7" aria-describedby="contact-form-note">
            <p id="contact-form-note" className="text-[0.75rem] text-navy/68">
              Les champs marqués d&apos;un astérisque (*) sont obligatoires. Comptez deux minutes.
            </p>

            {(serverError || errorCount > 0) && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-[#b3261e]/25 bg-[#fdf4f3] px-4 py-3 text-[0.8125rem] leading-relaxed text-[#7f1b15]"
              >
                {serverError || "Merci de vérifier les champs signalés ci-dessous avant d'envoyer votre demande."}
              </div>
            )}

            <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-[0.8125rem] font-medium text-navy/80">
                  Votre nom <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ex. : Awa Mensah"
                  value={form.name}
                  onChange={handleChange("name")}
                  aria-required="true"
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={cn(BASE_INPUT, "h-[3.25rem]")}
                />
                {errors.name && (
                  <p id="contact-name-error" className={ERROR_TEXT}>
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[0.8125rem] font-medium text-navy/80">
                  Votre e-mail <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="vous@entreprise.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  aria-required="true"
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={cn(BASE_INPUT, "h-[3.25rem]")}
                />
                {errors.email && (
                  <p id="contact-email-error" className={ERROR_TEXT}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-[0.8125rem] font-medium text-navy/80">
                  Entreprise ou organisation{" "}
                  <span className="font-normal text-navy/68">(facultatif)</span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Nom de votre structure"
                  value={form.company}
                  onChange={handleChange("company")}
                  aria-invalid={errors.company ? "true" : undefined}
                  aria-describedby={errors.company ? "contact-company-error" : undefined}
                  className={cn(BASE_INPUT, "h-[3.25rem]")}
                />
                {errors.company && (
                  <p id="contact-company-error" className={ERROR_TEXT}>
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-project-type" className="block text-[0.8125rem] font-medium text-navy/80">
                  Type de projet <span aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange("projectType")}
                    aria-required="true"
                    aria-invalid={errors.projectType ? "true" : undefined}
                    aria-describedby={errors.projectType ? "contact-project-type-error" : undefined}
                    className={cn(
                      BASE_INPUT,
                      "h-[3.25rem] appearance-none pr-10",
                      form.projectType ? "text-navy" : "text-navy/68",
                    )}
                  >
                    <option value="" disabled>
                      Choisissez un type de projet
                    </option>
                    {projectTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevron-down"
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-navy/70"
                    aria-hidden="true"
                  />
                </div>
                {errors.projectType && (
                  <p id="contact-project-type-error" className={ERROR_TEXT}>
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-budget" className="block text-[0.8125rem] font-medium text-navy/80">
                  Budget indicatif <span aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange("budget")}
                    aria-required="true"
                    aria-invalid={errors.budget ? "true" : undefined}
                    aria-describedby={errors.budget ? "contact-budget-error" : "contact-budget-help"}
                    className={cn(
                      BASE_INPUT,
                      "h-[3.25rem] appearance-none pr-10",
                      form.budget ? "text-navy" : "text-navy/68",
                    )}
                  >
                    <option value="" disabled>
                      Choisissez une fourchette
                    </option>
                    {budgetOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevron-down"
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-navy/70"
                    aria-hidden="true"
                  />
                </div>
                {errors.budget ? (
                  <p id="contact-budget-error" className={ERROR_TEXT}>
                    {errors.budget}
                  </p>
                ) : (
                  <p id="contact-budget-help" className="mt-1.5 text-[0.75rem] leading-snug text-navy/68">
                    Une estimation suffit&nbsp;: le budget est affiné ensemble après le premier échange.
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="block text-[0.8125rem] font-medium text-navy/80">
                  Votre projet <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Quelle est votre activité&nbsp;? Quel problème cherchez-vous à résoudre&nbsp;? Avez-vous une échéance, des références ou des contenus déjà prêts&nbsp;?"
                  value={form.message}
                  onChange={handleChange("message")}
                  aria-required="true"
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : "contact-message-help"}
                  className={cn(BASE_INPUT, "min-h-[9.5rem] resize-y py-3.5 leading-relaxed")}
                />
                {errors.message ? (
                  <p id="contact-message-error" className={ERROR_TEXT}>
                    {errors.message}
                  </p>
                ) : (
                  <p id="contact-message-help" className="mt-1.5 text-[0.75rem] leading-snug text-navy/68">
                    Plus vous êtes précis, plus notre première réponse sera utile.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-start gap-3">
                <span className="relative mt-0.5 flex shrink-0">
                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={handleChange("consent")}
                    aria-required="true"
                    aria-invalid={errors.consent ? "true" : undefined}
                    aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                    className="peer size-5 appearance-none rounded-md border border-navy/20 bg-[var(--field-bg)] transition-colors checked:border-lime checked:bg-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  />
                  <Icon
                    name="check"
                    size={13}
                    strokeWidth={2.6}
                    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-on-accent opacity-0 transition-opacity peer-checked:opacity-100"
                    aria-hidden="true"
                  />
                </span>
                <p className="text-[0.8125rem] leading-relaxed text-navy/65">
                  <label htmlFor="contact-consent" className="cursor-pointer">
                    J&apos;accepte que Creative Lab utilise ces informations dans le seul but de
                    répondre à ma demande.
                  </label>{" "}
                  <Link
                    href="/confidentialite"
                    className="font-medium text-navy underline decoration-navy/30 underline-offset-2 transition-colors hover:decoration-navy"
                  >
                    Politique de confidentialité
                  </Link>
                  .
                </p>
              </div>
              {errors.consent && (
                <p id="contact-consent-error" className={cn(ERROR_TEXT, "ml-8")}>
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="hp-field" aria-hidden="true">
              <label htmlFor="contact-website">Ne pas remplir ce champ</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange("website")}
              />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status === "submitting"}
                className={cn(
                  buttonStyles("lime", "lg"),
                  "w-full justify-between disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[16rem]",
                )}
              >
                <span>{status === "submitting" ? "Envoi en cours…" : "Envoyer ma demande"}</span>
                <span className={buttonIconStyles("lime", "lg")} aria-hidden="true">
                  {status === "submitting" ? (
                    <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  ) : (
                    <Icon name="arrow-up-right" size={20} />
                  )}
                </span>
              </button>
              <p className="text-[0.75rem] leading-relaxed text-navy/70">
                En envoyant ce formulaire, vous ne vous engagez à rien. Nous vous répondons{" "}
                {siteConfig.responseTime}.
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
