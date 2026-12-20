import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className, size = 34 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M20 1.5c1.5 9.6 8.9 17 18.5 18.5C28.9 21.5 21.5 28.9 20 38.5 18.5 28.9 11.1 21.5 1.5 20 11.1 18.5 18.5 11.1 20 1.5Z"
        fill="var(--color-lime)"
      />
      <circle cx="20" cy="20" r="4.2" fill="var(--color-ink)" />
      <circle cx="33.2" cy="6.8" r="1.8" fill="var(--color-lime)" />
    </svg>
  );
}

export function Logo({
  className,
  markSize = 30,
  href = "/",
}: {
  className?: string;
  markSize?: number;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-sm text-bone transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
        className,
      )}
    >
      <LogoMark size={markSize} className="transition-transform duration-500 ease-out group-hover:rotate-90" />
      <span className="inline-flex items-baseline text-[1.0625rem] leading-none tracking-[-0.045em] sm:text-[1.125rem]">
        <span className="font-bold">CREATIVE</span>
        <span className="ml-1 font-light text-bone/80">LAB</span>
        <span className="ml-0.5 text-[0.5rem] font-medium text-accent-ink">®</span>
      </span>
      <span className="sr-only">— Accueil</span>
    </Link>
  );
}
