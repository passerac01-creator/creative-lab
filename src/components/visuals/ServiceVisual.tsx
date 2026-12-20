import type { ServiceVisualId } from "@/data/services";
import { cn } from "@/lib/utils";
import { MiniSite } from "./MiniSite";

const labels: Record<ServiceVisualId, string> = {
  web: "Aperçu d'un site e-commerce premium avec sa fondatrice dans un showroom — concept Maison Éléa",
  apps: "Aperçu d'un site SaaS avec un directeur commercial et un tableau de bord — concept Pilot",
  motion: "Aperçu d'une campagne motion design avec un danseur dans une lumière bleue — concept Volt",
  design: "Aperçu d'une boutique d'artisanat avec un artisan dans son atelier — concept Atelier Kora",
};

export function ServiceVisual({
  visual,
  className,
}: {
  visual: ServiceVisualId;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "service-stage service-stage--site",
        `service-stage--${visual}`,
        className,
      )}
      role="img"
      aria-label={labels[visual]}
    >
      <MiniSite site={visual} className="service-stage__site" />
    </div>
  );
}
