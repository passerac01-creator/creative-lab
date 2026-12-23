/** Orbe du CTA : la lumière et la position suivent le pointeur (SpotlightTracker). */
export function CtaOrb() {
  return (
    <div className="cta-orb" data-orb="" aria-hidden="true">
      <div className="cta-orb-ring animate-spin-slow">
        <span className="cta-orb-dot" />
      </div>
      <div className="cta-orb-core" />
      <span className="cta-orb-tag">Votre idée — notre prochain défi</span>
    </div>
  );
}
