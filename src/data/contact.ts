export type SelectOption = {
  value: string;
  label: string;
};

export const projectTypeOptions: SelectOption[] = [
  { value: "site-web", label: "Site web (vitrine, corporate, e-commerce…)" },
  { value: "application", label: "Application ou logiciel sur mesure" },
  { value: "motion-video", label: "Motion design ou vidéo" },
  { value: "design-identite", label: "Design ou identité visuelle" },
  { value: "plusieurs", label: "Plusieurs expertises / je ne sais pas encore" },
  { value: "autre", label: "Autre demande" },
];

export const budgetOptions: SelectOption[] = [
  { value: "moins-25000", label: "Moins de 25 000 FCFA" },
  { value: "25000-50000", label: "25 000 – 50 000 FCFA" },
  { value: "50000-150000", label: "50 000 – 150 000 FCFA" },
  { value: "150000-500000", label: "150 000 – 500 000 FCFA" },
  { value: "plus-500000", label: "Plus de 500 000 FCFA" },
  { value: "a-definir", label: "Je ne sais pas encore" },
];

export const projectTypeValues = projectTypeOptions.map((option) => option.value);
export const budgetValues = budgetOptions.map((option) => option.value);

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget: string;
  message: string;
  consent: boolean;
  /** Champ piège anti-spam : doit rester vide. */
  website?: string;
};

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "company" | "projectType" | "budget" | "message" | "consent", string>
>;

export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { max: 160 },
  company: { max: 120 },
  message: { min: 20, max: 4000 },
} as const;

export function validateContactPayload(input: unknown): {
  data?: ContactPayload;
  errors?: ContactFieldErrors;
} {
  const errors: ContactFieldErrors = {};

  if (typeof input !== "object" || input === null) {
    return { errors: { name: "Requête invalide." } };
  }

  const raw = input as Record<string, unknown>;
  const asString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

  const name = asString(raw.name).replace(/\s+/g, " ");
  const email = asString(raw.email).toLowerCase();
  const company = asString(raw.company).replace(/\s+/g, " ");
  const projectType = asString(raw.projectType);
  const budget = asString(raw.budget);
  const message = asString(raw.message);
  const consent = raw.consent === true || raw.consent === "true" || raw.consent === "on";
  const website = asString(raw.website);

  if (name.length < contactLimits.name.min) {
    errors.name = "Indiquez votre nom (2 caractères minimum).";
  } else if (name.length > contactLimits.name.max) {
    errors.name = "Le nom est trop long.";
  }

  if (!email) {
    errors.email = "Indiquez votre adresse e-mail.";
  } else if (email.length > contactLimits.email.max) {
    errors.email = "L'adresse e-mail est trop longue.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Vérifiez le format de votre adresse e-mail.";
  }

  if (company.length > contactLimits.company.max) {
    errors.company = "Le nom de l'entreprise est trop long.";
  }

  if (!projectTypeValues.includes(projectType)) {
    errors.projectType = "Choisissez un type de projet.";
  }

  if (!budgetValues.includes(budget)) {
    errors.budget = "Choisissez une fourchette de budget.";
  }

  if (message.length < contactLimits.message.min) {
    errors.message = "Décrivez votre projet en quelques mots (20 caractères minimum).";
  } else if (message.length > contactLimits.message.max) {
    errors.message = "Votre message dépasse 4 000 caractères. Résumez-le ou écrivez-nous directement.";
  }

  if (!consent) {
    errors.consent = "Merci d'accepter l'utilisation de vos informations pour être recontacté.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      name,
      email,
      company: company || undefined,
      projectType,
      budget,
      message,
      consent,
      website: website || undefined,
    },
  };
}

export function getProjectTypeLabel(value: string): string {
  return projectTypeOptions.find((option) => option.value === value)?.label ?? value;
}

export function getBudgetLabel(value: string): string {
  return budgetOptions.find((option) => option.value === value)?.label ?? value;
}
