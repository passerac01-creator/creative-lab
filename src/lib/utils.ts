import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path = ""): string {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatReference(prefix = "CL"): string {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${year}${random}`;
}
