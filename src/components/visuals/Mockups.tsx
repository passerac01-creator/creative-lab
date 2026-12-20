import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────────
   Tous les mockups sont des compositions originales en HTML/CSS/SVG.
   Ils sont décoratifs (aria-hidden) et ne contiennent aucune donnée
   cliente réelle : ce sont des interfaces de démonstration.
   Ils s'adaptent à leur largeur grâce aux container queries (cqw/em).
   ───────────────────────────────────────────────────────────── */

export function StorefrontMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame ec-frame", className)} aria-hidden="true">
      <div className="mock ec">
        <div className="ec-chrome">
          <div className="ec-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="ec-url">
            <span className="ec-lock" />
            maison-elea.com
          </div>
          <span className="ec-chrome-space" />
        </div>

        <div className="ec-page">
          <div className="ec-nav">
            <span className="ec-logo">MAISON ÉLÉA</span>
            <div className="ec-links">
              <span>Nouveautés</span>
              <span>Mobilier</span>
              <span>Objets</span>
              <span>Journal</span>
            </div>
            <div className="ec-tools">
              <span>Rechercher</span>
              <span>
                Panier <i>2</i>
              </span>
            </div>
          </div>

          <div className="ec-hero">
            <div className="ec-copy">
              <div className="ec-kicker">Collection — Automne 2026</div>
              <div className="ec-title">
                Des objets
                <br />
                qui ont
                <br />
                <em>une âme.</em>
              </div>
              <p>
                Mobilier et pièces façonnées à la main, pensés pour traverser le temps.
              </p>
              <div className="ec-cta">
                <span>Découvrir la collection</span>
                <i>↗</i>
              </div>
            </div>

            <div className="ec-stage">
              <div className="ec-arch" />
              <div className="ec-sun" />
              <div className="ec-floor" />
              <svg className="ec-branch" viewBox="0 0 120 190" fill="none" aria-hidden="true">
                <path
                  d="M62 185c-3-44 2-84 18-124 7-18 16-33 28-46"
                  stroke="#2D3A2C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M70 96c-13-7-22-18-27-33 16 5 27 15 31 29M78 74c2-15 10-27 23-36-2 17-9 30-22 39M84 55c-9-8-14-18-15-30 12 7 19 17 21 29M65 137c14-1 26 5 35 17-15 2-27-3-37-13M72 112c10 1 19 6 26 15-11 1-20-3-28-11"
                  stroke="#2D3A2C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="rgba(45,58,44,0.08)"
                />
                <circle cx="108" cy="15" r="6" fill="#C86B4A" />
                <circle cx="93" cy="38" r="4.5" fill="#C86B4A" />
                <circle cx="102" cy="52" r="4" fill="#A95033" />
              </svg>
              <div className="ec-plinth" />
              <div className="ec-vase">
                <div className="ec-vase-neck" />
                <div className="ec-vase-body" />
              </div>
              <div className="ec-caption">
                <span>Pièce n°04</span>
                <b>Vase Onda</b>
              </div>
            </div>
          </div>

          <div className="ec-strip">
            <div className="ec-item">
              <div className="ec-thumb ec-thumb-1">
                <div className="ec-chair">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="ec-item-meta">
                <b>Fauteuil Alba</b>
                <span>1 240 €</span>
              </div>
            </div>
            <div className="ec-item">
              <div className="ec-thumb ec-thumb-2">
                <div className="ec-lamp">
                  <i />
                  <i />
                </div>
              </div>
              <div className="ec-item-meta">
                <b>Lampe Sora</b>
                <span>480 €</span>
              </div>
            </div>
            <div className="ec-item ec-item-note">
              <div className="ec-note">
                <span>Édition numérotée</span>
                <b>Chaque pièce est fabriquée en petite série.</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Pilot — Dashboard SaaS ─────────────────────────────────── */

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame ds-frame", className)} aria-hidden="true">
      <div className="mock ds">
        <aside className="ds-side">
          <div className="ds-brand">
            <span className="ds-logo">P</span>
            <span>pilot</span>
          </div>
          <div className="ds-nav">
            <span className="is-active">
              <i />
              Vue d&apos;ensemble
            </span>
            <span>
              <i />
              Pipeline
            </span>
            <span>
              <i />
              Revenus
            </span>
            <span>
              <i />
              Clients
            </span>
            <span>
              <i />
              Rapports
            </span>
          </div>
          <div className="ds-side-bottom">
            <div className="ds-goal">
              <div className="ds-goal-head">
                <span>Objectif trimestriel</span>
                <b>72 %</b>
              </div>
              <div className="ds-goal-bar">
                <i />
              </div>
            </div>
            <div className="ds-user">
              <span className="ds-avatar">CM</span>
              <div>
                <b>Camille M.</b>
                <small>Administratrice</small>
              </div>
            </div>
          </div>
        </aside>

        <div className="ds-main">
          <div className="ds-top">
            <div>
              <span className="ds-hello">Vue d&apos;ensemble</span>
              <div className="ds-title">Bonjour Camille, voici votre semaine.</div>
            </div>
            <div className="ds-actions">
              <span>
                Ce mois <i>▾</i>
              </span>
              <span className="ds-export">Exporter</span>
            </div>
          </div>

          <div className="ds-kpis">
            <div className="ds-kpi ds-kpi-main">
              <span>Revenus récurrents</span>
              <b>48 320 €</b>
              <small>
                <i>+12,4 %</i> vs mois dernier
              </small>
              <svg className="ds-spark" viewBox="0 0 220 60" preserveAspectRatio="none">
                <path
                  d="M0 48 C20 45 28 38 44 40 C62 42 70 28 88 31 C104 34 112 22 130 24 C150 26 160 12 178 16 C194 19 204 8 220 6 L220 60 L0 60 Z"
                  fill="rgba(255,255,255,0.16)"
                />
                <path
                  d="M0 48 C20 45 28 38 44 40 C62 42 70 28 88 31 C104 34 112 22 130 24 C150 26 160 12 178 16 C194 19 204 8 220 6"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="220" cy="6" r="4" fill="#ffffff" />
              </svg>
            </div>

            <div className="ds-kpi">
              <span>Clients actifs</span>
              <b>1 284</b>
              <small>
                <i>+86</i> ce mois
              </small>
              <div className="ds-bars">
                {[34, 48, 42, 58, 50, 68, 76, 64, 82, 92].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>

            <div className="ds-kpi">
              <span>Taux de conversion</span>
              <b>6,8 %</b>
              <small>
                <i>+0,9 pt</i> vs mois dernier
              </small>
              <div className="ds-ring">
                <svg viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="17" fill="none" stroke="rgba(220,229,223,0.12)" strokeWidth="5" />
                  <circle
                    cx="22"
                    cy="22"
                    r="17"
                    fill="none"
                    stroke="#5b9bff"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="106.8"
                    strokeDashoffset="34"
                    transform="rotate(-90 22 22)"
                  />
                </svg>
                <span>68</span>
              </div>
            </div>
          </div>

          <div className="ds-grid">
            <div className="ds-panel ds-chart">
              <div className="ds-panel-head">
                <b>Évolution des revenus</b>
                <div className="ds-legend">
                  <span>
                    <i className="is-lime" /> 2026
                  </span>
                  <span>
                    <i className="is-muted" /> 2025
                  </span>
                </div>
              </div>
              <svg viewBox="0 0 360 128" preserveAspectRatio="none" className="ds-chart-svg">
                <defs>
                  <linearGradient id="dsArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4d8dff" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#4d8dff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[24, 56, 88, 120].map((y) => (
                  <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="rgba(220,229,223,0.08)" strokeWidth="1" />
                ))}
                <path
                  d="M0 104 C30 98 44 102 68 86 C92 70 110 84 136 70 C160 57 178 64 204 48 C230 32 248 42 276 28 C302 15 328 22 360 8"
                  fill="none"
                  stroke="rgba(220,229,223,0.25)"
                  strokeWidth="2"
                  strokeDasharray="4 5"
                />
                <path
                  d="M0 112 C24 106 44 96 68 94 C94 92 108 72 136 76 C162 80 178 52 204 56 C230 60 250 34 276 36 C304 38 330 16 360 12 L360 128 L0 128 Z"
                  fill="url(#dsArea)"
                />
                <path
                  d="M0 112 C24 106 44 96 68 94 C94 92 108 72 136 76 C162 80 178 52 204 56 C230 60 250 34 276 36 C304 38 330 16 360 12"
                  fill="none"
                  stroke="#5b9bff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="276" cy="36" r="5" fill="#0A0F0D" stroke="#5b9bff" strokeWidth="2.5" />
              </svg>
              <div className="ds-axis">
                <span>Jan</span>
                <span>Fév</span>
                <span>Mar</span>
                <span>Avr</span>
                <span>Mai</span>
                <span>Juin</span>
                <span>Juil</span>
              </div>
            </div>

            <div className="ds-panel ds-tasks">
              <div className="ds-panel-head">
                <b>Prochaines étapes</b>
                <span>Tout voir</span>
              </div>
              <div className="ds-task">
                <span className="ds-task-icon is-lime">✓</span>
                <div>
                  <b>Relancer 3 devis en attente</b>
                  <small>Cette semaine</small>
                </div>
                <span className="ds-pill">Priorité</span>
              </div>
              <div className="ds-task">
                <span className="ds-task-icon">↗</span>
                <div>
                  <b>Préparer le point mensuel</b>
                  <small>Jeudi — 14 h</small>
                </div>
                <span className="ds-pill is-muted">Équipe</span>
              </div>
              <div className="ds-task">
                <span className="ds-task-icon">◎</span>
                <div>
                  <b>Valider le prévisionnel</b>
                  <small>Vendredi — 10 h</small>
                </div>
                <span className="ds-pill is-muted">Finance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Groupe Vela — Site corporate ───────────────────────────── */

export function CorporateMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame vc-frame", className)} aria-hidden="true">
      <div className="mock vc">
        <div className="vc-nav">
          <div className="vc-logo">
            <i />
            GROUPE VELA
          </div>
          <div className="vc-links">
            <span>Le groupe</span>
            <span>Expertises</span>
            <span>Projets</span>
            <span>Carrières</span>
            <span>Journal</span>
          </div>
          <span className="vc-contact">Nous écrire ↗</span>
        </div>

        <div className="vc-hero">
          <div className="vc-copy">
            <div className="vc-kicker">Énergie · Infrastructures · Mobilité</div>
            <div className="vc-title">
              Bâtir ce qui
              <br />
              <em>relie.</em>
            </div>
            <p>
              Nous concevons et accompagnons les infrastructures qui préparent
              la transition énergétique des territoires.
            </p>
            <div className="vc-cta">
              <span>Découvrir le groupe</span>
              <i>→</i>
            </div>
          </div>

          <div className="vc-visual">
            <svg viewBox="0 0 420 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="vcSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#11202B" />
                  <stop offset="58%" stopColor="#1D3442" />
                  <stop offset="100%" stopColor="#0A1319" />
                </linearGradient>
                <linearGradient id="vcTower" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1B2B35" />
                  <stop offset="100%" stopColor="#0C161D" />
                </linearGradient>
                <linearGradient id="vcGlow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#D7E8F5" />
                  <stop offset="100%" stopColor="#6C90A8" />
                </linearGradient>
                <pattern id="vcWindows" width="14" height="16" patternUnits="userSpaceOnUse">
                  <rect x="3" y="4" width="8" height="7" rx="1" fill="rgba(159,179,200,0.22)" />
                </pattern>
              </defs>
              <rect width="420" height="340" fill="url(#vcSky)" />
              <circle cx="318" cy="96" r="58" fill="url(#vcGlow)" opacity="0.95" />
              <circle cx="318" cy="96" r="86" fill="none" stroke="rgba(159,179,200,0.25)" strokeWidth="1" />
              <circle cx="318" cy="96" r="122" fill="none" stroke="rgba(159,179,200,0.13)" strokeWidth="1" />
              <path d="M0 270 C80 232 150 240 220 214 C284 190 342 196 420 160 L420 340 L0 340 Z" fill="#0A1218" />
              <rect x="48" y="132" width="68" height="176" fill="url(#vcTower)" />
              <rect x="52" y="136" width="60" height="168" fill="url(#vcWindows)" />
              <rect x="126" y="86" width="82" height="222" fill="url(#vcTower)" />
              <rect x="130" y="92" width="74" height="212" fill="url(#vcWindows)" />
              <rect x="126" y="80" width="82" height="6" fill="#2f7bff" opacity="0.9" />
              <rect x="218" y="158" width="58" height="150" fill="url(#vcTower)" />
              <rect x="222" y="162" width="50" height="142" fill="url(#vcWindows)" />
              <rect x="288" y="190" width="92" height="118" fill="#0D171E" />
              <rect x="294" y="198" width="80" height="7" fill="rgba(159,179,200,0.28)" />
              <rect x="294" y="214" width="52" height="5" fill="rgba(159,179,200,0.16)" />
              <path d="M0 308 L420 284" stroke="rgba(159,179,200,0.38)" strokeWidth="1.5" />
              <path d="M0 322 L420 298" stroke="rgba(183,255,60,0.55)" strokeWidth="1.5" />
              <g stroke="rgba(159,179,200,0.3)" strokeWidth="1">
                <path d="M30 340 C60 288 120 274 180 278" fill="none" />
                <path d="M180 278 C250 282 330 260 400 210" fill="none" />
                <path d="M180 278 L118 214 M180 278 L240 222 M180 278 L60 236 M180 278 L332 232" />
              </g>
              <rect x="172" y="262" width="18" height="50" fill="#2f7bff" />
              <rect x="234" y="286" width="10" height="30" fill="#9FB3C8" opacity="0.7" />
            </svg>
            <div className="vc-badge">
              <span>Rapport d&apos;activité</span>
              <b>2025 — 2026</b>
              <i>↗</i>
            </div>
          </div>
        </div>

        <div className="vc-bottom">
          <div className="vc-service">
            <b>01</b>
            <div>
              <span>Concevoir</span>
              <small>Ingénierie & architecture de projets</small>
            </div>
          </div>
          <div className="vc-service">
            <b>02</b>
            <div>
              <span>Financer</span>
              <small>Montage & partenariats stratégiques</small>
            </div>
          </div>
          <div className="vc-service">
            <b>03</b>
            <div>
              <span>Exploiter</span>
              <small>Performance & maintenance durable</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Rive & Pierre — Site immobilier ────────────────────────── */

export function RealEstateMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame re-frame", className)} aria-hidden="true">
      <div className="mock re">
        <div className="re-nav">
          <div className="re-logo">
            Rive <em>&</em> Pierre
          </div>
          <div className="re-links">
            <span>Biens</span>
            <span>Vendre</span>
            <span>Notre approche</span>
            <span>Journal</span>
          </div>
          <div className="re-right">
            <span className="re-fav">Favoris (3)</span>
            <span className="re-contact">Prendre rendez-vous</span>
          </div>
        </div>

        <div className="re-hero">
          <div className="re-copy">
            <div className="re-kicker">Architecture & biens d&apos;exception</div>
            <div className="re-title">
              L&apos;art de vivre,
              <br />
              <em>au bon endroit.</em>
            </div>

            <div className="re-search">
              <div className="re-field">
                <span>Rechercher</span>
                <b>Lieu, région, référence</b>
              </div>
              <div className="re-field">
                <span>Type de bien</span>
                <b>Maison, villa, loft…</b>
              </div>
              <div className="re-field">
                <span>Budget</span>
                <b>Jusqu&apos;à 2,5 M€</b>
              </div>
              <div className="re-search-btn">⌕</div>
            </div>
          </div>

          <div className="re-visual">
            <div className="re-arch">
              <svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs>
                  <linearGradient id="reSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D8E5E1" />
                    <stop offset="55%" stopColor="#F0D9B8" />
                    <stop offset="100%" stopColor="#D8B48A" />
                  </linearGradient>
                  <linearGradient id="reHouse" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F6F1E7" />
                    <stop offset="100%" stopColor="#D8CDBB" />
                  </linearGradient>
                </defs>
                <rect width="360" height="300" fill="url(#reSky)" />
                <circle cx="268" cy="86" r="44" fill="#F8E9CF" opacity="0.95" />
                <path d="M0 208 C60 176 112 180 170 164 C230 146 288 160 360 122 L360 300 L0 300 Z" fill="#7F8F7A" />
                <path d="M0 238 C84 214 146 226 214 202 C272 182 322 190 360 176 L360 300 L0 300 Z" fill="#5E705D" />
                <rect x="64" y="150" width="172" height="96" fill="url(#reHouse)" />
                <rect x="56" y="144" width="188" height="10" fill="#EFE7D8" />
                <rect x="84" y="174" width="54" height="72" fill="#26332D" />
                <rect x="150" y="174" width="30" height="36" fill="#C7A27A" />
                <rect x="192" y="174" width="30" height="36" fill="#C7A27A" />
                <rect x="150" y="222" width="72" height="24" fill="#26332D" />
                <rect x="68" y="242" width="168" height="8" fill="#D9CDB9" />
                <path d="M56 144 L150 112 L244 144 Z" fill="#F6F0E3" />
                <rect x="150" y="128" width="54" height="18" fill="#E7DDCB" />
                <path d="M0 266 C80 254 180 262 360 240" fill="none" stroke="rgba(244,240,232,0.45)" strokeWidth="2" />
              </svg>
            </div>
            <div className="re-arch-outline" />
            <div className="re-card">
              <div className="re-card-img">
                <span>Coup de cœur</span>
              </div>
              <div className="re-card-body">
                <b>Villa Solaire</b>
                <span>Domaine de l&apos;Aube · 5 pièces · 240 m²</span>
                <em>2 450 000 €</em>
              </div>
            </div>
          </div>
        </div>

        <div className="re-strip">
          <span>Biens sélectionnés</span>
          <span>Conseil sur mesure</span>
          <span>Estimation confidentielle</span>
          <span>Visites privées</span>
        </div>
      </div>
    </div>
  );
}

/* ── Kairos — Application de gestion ────────────────────────── */

export function ManagementMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame km-frame", className)} aria-hidden="true">
      <div className="mock km">
        <div className="km-app">
          <div className="km-top">
            <div className="km-brand">
              <span className="km-logo">K</span>
              <span>kairos</span>
              <span className="km-crumb">/ Production</span>
            </div>
            <div className="km-search">Rechercher une commande…</div>
            <div className="km-avatars">
              <i>AL</i>
              <i>MB</i>
              <i>+3</i>
            </div>
          </div>

          <div className="km-body">
            <div className="km-side">
              <div className="km-nav">
                <span className="is-active">
                  <i />
                  Aujourd&apos;hui
                </span>
                <span>
                  <i />
                  Commandes
                </span>
                <span>
                  <i />
                  Planning
                </span>
                <span>
                  <i />
                  Stock
                </span>
                <span>
                  <i />
                  Clients
                </span>
              </div>
              <div className="km-load">
                <span>Charge de l&apos;atelier</span>
                <b>78 %</b>
                <div className="km-load-bar">
                  <i />
                </div>
                <small>Semaine 12 · 4 projets actifs</small>
              </div>
            </div>

            <div className="km-main">
              <div className="km-head">
                <div>
                  <span className="km-kicker">Mardi 17 mars</span>
                  <div className="km-title">Bonjour Léa, voici l&apos;atelier aujourd&apos;hui.</div>
                </div>
                <span className="km-new">+ Nouvelle commande</span>
              </div>

              <div className="km-kpis">
                <div>
                  <span>En production</span>
                  <b>14</b>
                  <small>4 à livrer cette semaine</small>
                </div>
                <div>
                  <span>À valider</span>
                  <b>05</b>
                  <small>3 devis en attente</small>
                </div>
                <div className="is-accent">
                  <span>Prêtes à livrer</span>
                  <b>08</b>
                  <small>2 retraits aujourd&apos;hui</small>
                </div>
              </div>

              <div className="km-board">
                <div className="km-board-head">
                  <b>Production — semaine 12</b>
                  <span>Voir le planning →</span>
                </div>
                <div className="km-row">
                  <span className="km-check is-done">✓</span>
                  <div className="km-row-main">
                    <b>Banquette sur mesure</b>
                    <small>Commande #1048 · Atelier 2</small>
                  </div>
                  <span className="km-tag is-lime">Prête</span>
                  <div className="km-progress">
                    <i style={{ width: "88%" }} />
                  </div>
                  <span className="km-person">AL</span>
                </div>
                <div className="km-row">
                  <span className="km-check" />
                  <div className="km-row-main">
                    <b>Table chêne massif</b>
                    <small>Commande #1052 · Atelier 1</small>
                  </div>
                  <span className="km-tag">En cours</span>
                  <div className="km-progress">
                    <i style={{ width: "54%" }} />
                  </div>
                  <span className="km-person is-sand">MB</span>
                </div>
                <div className="km-row">
                  <span className="km-check" />
                  <div className="km-row-main">
                    <b>Paire de fauteuils</b>
                    <small>Commande #1055 · Atelier 2</small>
                  </div>
                  <span className="km-tag is-soft">À venir</span>
                  <div className="km-progress">
                    <i style={{ width: "22%" }} />
                  </div>
                  <span className="km-person is-lime">JT</span>
                </div>
                <div className="km-row">
                  <span className="km-check" />
                  <div className="km-row-main">
                    <b>Bibliothèque sur mesure</b>
                    <small>Commande #1059 · Atelier 1</small>
                  </div>
                  <span className="km-tag is-soft">À venir</span>
                  <div className="km-progress">
                    <i style={{ width: "10%" }} />
                  </div>
                  <span className="km-person is-sand">SD</span>
                </div>
                <div className="km-row km-row-more">
                  <span className="km-check is-done">✓</span>
                  <div className="km-row-main">
                    <b>Console d&apos;entrée — devis validé</b>
                    <small>Commande #1061 · Atelier 2</small>
                  </div>
                  <span className="km-tag is-lime">Planifiée</span>
                  <span className="km-person">LT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="km-phone">
          <div className="km-notch" />
          <div className="km-phone-head">
            <span>Kairos</span>
            <i>•••</i>
          </div>
          <div className="km-phone-title">Aujourd&apos;hui</div>
          <div className="km-phone-date">Mardi 17 mars</div>
          <div className="km-phone-card">
            <span className="km-phone-tag">Prête à livrer</span>
            <b>Commande #1048</b>
            <small>Banquette sur mesure · Atelier 2</small>
            <div className="km-phone-progress">
              <i style={{ width: "100%" }} />
            </div>
          </div>
          <div className="km-phone-card is-dim">
            <span className="km-phone-tag is-muted">En cours</span>
            <b>Commande #1052</b>
            <small>Table chêne massif · Atelier 1</small>
            <div className="km-phone-progress">
              <i style={{ width: "54%" }} />
            </div>
          </div>
          <div className="km-phone-nav">
            <i className="is-active" />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Volt — Publicité motion design ─────────────────────────── */

const WAVE_BARS = [
  18, 34, 52, 28, 64, 82, 46, 30, 58, 74, 92, 60, 38, 48, 72, 88, 62, 36, 26, 54, 80, 94, 70, 44,
  30, 50, 76, 90, 58, 34, 22, 42, 66, 84, 56, 32, 48, 70, 86, 64, 38, 24, 46, 78, 96, 68, 42, 30,
  52, 74, 88, 60, 36, 26, 44, 68, 82, 54, 32, 20, 40, 62, 78, 50, 30, 22,
];

export function MotionMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame vm-frame", className)} aria-hidden="true">
      <div className="mock vm">
        <div className="vm-top">
          <div className="vm-brand">
            <span className="vm-volt">VOLT</span>
            <span>Film de lancement — 30 s</span>
          </div>
          <span className="vm-label">Concept motion design</span>
        </div>

        <div className="vm-poster">
          <div className="vm-rays" />
          <div className="vm-floor-grid" />
          <div className="vm-orb vm-orb-1" />
          <div className="vm-orb vm-orb-2" />
          <div className="vm-big">ÉNERGIE</div>
          <div className="vm-outline">EN MOUVEMENT</div>
          <div className="vm-can">
            <div className="vm-can-top" />
            <div className="vm-can-body">
              <span>VOLT</span>
              <small>ÉNERGIE CITRUS</small>
              <i>ϟ</i>
            </div>
            <div className="vm-can-shadow" />
          </div>
          <div className="vm-play">
            <span>▶</span>
            <small>30 s</small>
          </div>
          <div className="vm-tags">
            <span>2D / 3D</span>
            <span>Sound design</span>
            <span>9:16 · 1:1 · 16:9</span>
          </div>
        </div>

        <div className="vm-editor">
          <div className="vm-tracks">
            <div className="vm-track">
              <span className="vm-track-label">VIDÉO</span>
              <div className="vm-clips">
                <i className="a" />
                <i className="b" />
                <i className="c" />
                <i className="d" />
                <i className="e" />
              </div>
            </div>
            <div className="vm-track">
              <span className="vm-track-label">SON</span>
              <div className="vm-wave">
                {WAVE_BARS.map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
          <div className="vm-time">
            <span>00:00</span>
            <div className="vm-ruler">
              <i />
            </div>
            <span>00:30</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Showreel vertical (hero) ───────────────────────────────── */

export function ShowreelMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame sr-frame", className)} aria-hidden="true">
      <div className="mock sr">
        <div className="sr-bg" />
        <div className="sr-grid" />
        <div className="sr-orb" />
        <div className="sr-top">
          <span>SHOWREEL</span>
          <span>2026</span>
        </div>
        <div className="sr-title">
          MAKE
          <br />
          IT <em>MOVE.</em>
        </div>
        <div className="sr-play">
          <span>▶</span>
        </div>
        <div className="sr-bottom">
          <div className="sr-bars">
            {[42, 74, 56, 88, 62, 34, 70, 50, 80, 44, 66, 38].map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="sr-meta">
            <span>00:24</span>
            <span>MOTION · 2D / 3D</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Brand board (service Design) ───────────────────────────── */

export function BrandBoardMockup({ className }: { className?: string }) {
  return (
    <div className={cn("mock-frame bb-frame", className)} aria-hidden="true">
      <div className="mock bb">
        <div className="bb-top">
          <span>Identité de marque</span>
          <span>Atelier Noré — 01 / 04</span>
        </div>

        <div className="bb-grid">
          <div className="bb-logo-card">
            <svg viewBox="0 0 80 80" className="bb-mark" aria-hidden="true">
              <path d="M40 6c3.5 19 15.5 31 34.5 34.5C55.5 44 43.5 56 40 75 36.5 56 24.5 44 5.5 40.5 24.5 37 36.5 25 40 6Z" fill="#155EEF" />
              <circle cx="40" cy="40.5" r="8" fill="#0E1411" />
            </svg>
            <div className="bb-logo-name">
              atelier <em>noré</em>
            </div>
            <span>Architecture d&apos;intérieur</span>
          </div>

          <div className="bb-type-card">
            <div className="bb-aa">Aa</div>
            <div className="bb-type-info">
              <b>Instrument Serif</b>
              <span>ABCdefghijklm</span>
              <b className="bb-type-sans">Space Grotesk</b>
              <span>ABCDEFGHIJKLM</span>
            </div>
          </div>

          <div className="bb-colors">
            <div className="bb-swatch bb-sw-1">
              <span>Encre</span>
              <small>#101512</small>
            </div>
            <div className="bb-swatch bb-sw-2">
              <span>Ivoire</span>
              <small>#F2EFE7</small>
            </div>
            <div className="bb-swatch bb-sw-3">
              <span>Lime</span>
              <small>#155EEF</small>
            </div>
            <div className="bb-swatch bb-sw-4">
              <span>Argile</span>
              <small>#C9C1B2</small>
            </div>
          </div>

          <div className="bb-stationery">
            <div className="bb-card bb-card-front">
              <div className="bb-card-dots">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <span>noré</span>
              <small>Camille Duran · Architecte d&apos;intérieur</small>
            </div>
            <div className="bb-card bb-card-back">
              <div className="bb-back-mark">n</div>
              <small>atelier noré — Paris & Bordeaux</small>
            </div>
          </div>

          <div className="bb-ui-card">
            <div className="bb-ui-bar">
              <span>noré</span>
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="bb-ui-hero">
              <div>
                <small>Projet — Maison Aube</small>
                <b>Des espaces qui respirent.</b>
              </div>
              <div className="bb-ui-arch" />
            </div>
            <div className="bb-ui-strip">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
