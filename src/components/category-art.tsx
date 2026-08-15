// src/components/category-art.tsx
// One illustration generator per ArtVariant. Each fills a 0..200 viewBox
// edge-to-edge so it can sit behind a rounded-square frame or bleed to
// the edge of a full-circle card. Every color comes from the card's own
// palette — nothing here is hardcoded, so the art always matches its card.

import type { BeerCardData } from "@/lib/beer-data";

export function CategoryArt({ card }: { card: BeerCardData }) {
  const { illoBg, illoFg1, illoFg2 } = card;

  switch (card.artVariant) {
    case "stackedGrain":
      // Ale — quiet stacked sacks, a single dotted seam running through.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <rect x="52" y="46" width="96" height="46" rx="6" fill={illoFg1} />
          <rect x="52" y="108" width="96" height="46" rx="6" fill={illoFg1} />
          <line x1="100" y1="30" x2="100" y2="170" stroke={illoFg2} strokeWidth="2" strokeDasharray="3 7" />
          <circle cx="100" cy="46" r="2.5" fill={illoFg2} />
          <circle cx="100" cy="100" r="2.5" fill={illoFg2} />
          <circle cx="100" cy="154" r="2.5" fill={illoFg2} />
        </g>
      );

    case "citrusPetals":
      // IPA — overlapping rind-curl petals, grapefruit-cross-section energy.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <circle cx="72" cy="88" r="58" fill={illoFg1} />
          <circle cx="128" cy="108" r="46" fill={illoFg2} opacity="0.9" />
          <circle cx="150" cy="60" r="30" fill={illoFg1} opacity="0.85" />
          <path
            d="M60 88 A12 12 0 1 1 84 88 A12 12 0 1 1 60 88 Z"
            fill={illoBg}
            opacity="0.5"
          />
        </g>
      );

    case "facetedGlass":
      // Lager — faceted ice/glass triangles, cool and crystalline.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <polygon points="100,20 160,80 100,110 40,80" fill={illoFg1} />
          <polygon points="100,110 160,80 175,150 100,180" fill={illoFg2} />
          <polygon points="100,110 40,80 25,150 100,180" fill={illoFg1} opacity="0.75" />
          <polygon points="100,20 40,80 100,110 160,80" fill="none" stroke={illoBg} strokeWidth="2" />
        </g>
      );

    case "radiantRings":
      // Pilsner — concentric precision rings, sits inside a circular card.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          {[86, 68, 50, 32, 14].map((r, i) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? illoFg1 : illoFg2}
              strokeWidth="3"
            />
          ))}
          <circle cx="100" cy="100" r="6" fill={illoFg2} />
        </g>
      );

    case "emberTunnel":
      // Stout — dark radiating tunnel with a warm ember glow at center.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          {[90, 72, 54, 36].map((r) => (
            <circle key={r} cx="100" cy="130" r={r} fill="none" stroke={illoFg1} strokeWidth="10" opacity="0.5" />
          ))}
          <circle cx="100" cy="130" r="16" fill={illoFg2} />
          <circle cx="100" cy="130" r="16" fill={illoFg2} opacity="0.4">
            <animate attributeName="r" values="16;22;16" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
      );

    case "gearworks":
      // Porter — dockside ironworks, two interlocking gears.
      return (
        <g fill="none" stroke={illoFg2} strokeWidth="4">
          <rect width="200" height="200" fill={illoBg} stroke="none" />
          <GearShape cx={78} cy={90} r={34} teeth={8} fill={illoFg1} />
          <GearShape cx={138} cy={124} r={22} teeth={7} fill={illoFg2} />
          <circle cx="78" cy="90" r="8" fill={illoBg} />
          <circle cx="138" cy="124" r="6" fill={illoBg} />
        </g>
      );

    case "organicSwirl":
      // Wheat Beer — flowing field swirls.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <path
            d="M20 140 C60 100, 60 60, 100 60 C140 60, 140 110, 175 110"
            fill="none"
            stroke={illoFg2}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M20 100 C55 70, 70 130, 110 130 C150 130, 150 70, 180 50"
            fill="none"
            stroke={illoFg1}
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
      );

    case "softClouds":
      // Sour — hazy overlapping fruit clouds, sits inside a circular card.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <circle cx="80" cy="86" r="46" fill={illoFg1} />
          <circle cx="128" cy="70" r="30" fill={illoFg2} opacity="0.75" />
          <circle cx="120" cy="126" r="38" fill={illoFg1} opacity="0.85" />
          <circle cx="60" cy="140" r="24" fill={illoFg2} opacity="0.55" />
        </g>
      );

    case "rubberBlobs":
      // Amber Ale — warm rounded blob cluster.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <path
            d="M70 50 C110 40, 150 60, 150 100 C150 140, 110 160, 75 150 C40 140, 30 100, 45 75 C52 62, 60 54, 70 50 Z"
            fill={illoFg1}
          />
          <circle cx="140" cy="60" r="18" fill={illoFg2} />
          <circle cx="50" cy="150" r="14" fill={illoFg2} opacity="0.8" />
        </g>
      );

    case "starburst":
      // Saison — sparkling farmhouse fizz burst.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const x2 = 100 + Math.cos(angle) * 78;
            const y2 = 100 + Math.sin(angle) * 78;
            const x1 = 100 + Math.cos(angle) * 30;
            const y1 = 100 + Math.sin(angle) * 30;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? illoFg2 : illoFg1}
                strokeWidth={i % 3 === 0 ? 4 : 2}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="100" cy="100" r="20" fill={illoFg2} />
        </g>
      );

    case "barrelStripes":
      // Barleywine — cascading cask-aged diagonal stripes.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect
              key={i}
              x={-40 + i * 42}
              y="0"
              width="20"
              height="240"
              transform="rotate(28 100 100)"
              fill={i % 2 === 0 ? illoFg1 : illoFg2}
              opacity={i % 2 === 0 ? 0.85 : 1}
            />
          ))}
        </g>
      );

    case "inkBrush":
      // Craft Special — a single confident brush mark, one-off by nature.
      return (
        <g>
          <rect width="200" height="200" fill={illoBg} />
          <path
            d="M40 130 C70 60, 140 40, 165 70 C180 90, 150 100, 120 95 C90 90, 70 110, 90 135 C105 152, 140 148, 160 130"
            fill="none"
            stroke={illoFg1}
            strokeWidth="14"
            strokeLinecap="round"
          />
          <circle cx="150" cy="150" r="7" fill={illoFg2} />
        </g>
      );
  }
}

function GearShape({
  cx,
  cy,
  r,
  teeth,
  fill,
}: {
  cx: number;
  cy: number;
  r: number;
  teeth: number;
  fill: string;
}) {
  const points: string[] = [];
  const step = (Math.PI * 2) / (teeth * 2);
  for (let i = 0; i < teeth * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.78;
    const angle = i * step;
    points.push(`${cx + Math.cos(angle) * rad},${cy + Math.sin(angle) * rad}`);
  }
  return <polygon points={points.join(" ")} fill={fill} stroke="none" />;
}