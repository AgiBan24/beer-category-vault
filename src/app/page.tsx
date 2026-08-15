"use client";

// src/app/page.tsx
// Beer Category Vault
//
// Signature idea: a card's visual weight mirrors the beer it represents —
// pale lagers and pilsners sit in light, airy cards; stouts, saisons and
// barleywines sit in dark, dense ones. Pilsner and Sour break the grid
// into full circular tiles, the way the source grid mixes card shapes.

import { useMemo, useState, type CSSProperties } from "react";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import {
  beerCards,
  COMPARISON_CUES,
  type BeerCardData,
  type ComparisonCue,
} from "@/lib/beer-data";
import { CategoryArt } from "@/components/category-art";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

function cueValue(card: BeerCardData, cue: ComparisonCue): string {
  switch (cue) {
    case "Tasting Notes":
      return card.description;
    case "Bitterness (IBU)":
      return `${card.ibu} IBU`;
    case "ABV %":
      return `${card.abv.toFixed(1)}% ABV`;
    case "Success / Uncap":
      return `${card.uncaps.toLocaleString()} caps tapped`;
  }
}

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState<string>(beerCards[0].category);
  const [selectedCardId, setSelectedCardId] = useState<string>(beerCards[0].id);
  const [selectedCue, setSelectedCue] = useState<ComparisonCue>("Success / Uncap");

  const orderedCards = useMemo(() => {
    // The active style floats to the front of the grid; everything else
    // keeps its shelf order. This is the "update" the bottom bar triggers,
    // instead of emptying the grid down to a single card.
    const active = beerCards.find((c) => c.category === selectedCategory);
    if (!active) return beerCards;
    return [active, ...beerCards.filter((c) => c.id !== active.id)];
  }, [selectedCategory]);

  function selectCard(card: BeerCardData) {
    setSelectedCardId(card.id);
    setSelectedCategory(card.category);
  }

  return (
    <main
      className={`${display.variable} ${mono.variable} min-h-screen bg-[#F7F4EE] font-[family-name:var(--font-display)] text-[#1C1C1C] pb-28`}
    >
      {/* Header */}
      <header className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-12 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8B5E34]">
            Beer Category Vault
          </p>
          <p className="mt-2 text-lg leading-snug text-[#4A4640] sm:text-xl">
            Choose any beer style and explore every cap. The category updates, but the
            craftsmanship stays premium.
          </p>
        </div>

        <label className="flex flex-col gap-1 text-right sm:text-left">
          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#8B5E34]">
            Comparison Cue
          </span>
          <select
            value={selectedCue}
            onChange={(e) => setSelectedCue(e.target.value as ComparisonCue)}
            className="rounded-full border border-[#1C1C1C] bg-[#F7F4EE] px-4 py-2 font-[family-name:var(--font-mono)] text-sm text-[#1C1C1C] outline-none transition-colors hover:bg-[#1C1C1C] hover:text-[#F7F4EE] focus-visible:ring-2 focus-visible:ring-[#8B5E34]"
          >
            {COMPARISON_CUES.map((cue) => (
              <option key={cue} value={cue}>
                {cue}
              </option>
            ))}
          </select>
        </label>
      </header>

      {/* Grid */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-6 sm:grid-cols-3 lg:grid-cols-6">
        {orderedCards.map((card) => {
          const isActive = card.id === selectedCardId;
          const frameShape = card.shape === "circle" ? "rounded-full" : "rounded-xl";

          return (
            <div key={card.id} className="relative pb-2">
              <article
                className={`group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-3xl border-2 ${card.cardBgClass} ${card.borderColor} p-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg ${
                  card.isDark ? "text-[#F7F4EE]" : "text-[#1C1C1C]"
                }`}
              >
                {/* Top row: index badge + status badge */}
                <div className="relative z-10 flex items-start justify-between">
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] ${
                      card.isDark ? "bg-white/10" : "bg-black/5"
                    }`}
                  >
                    {card.number}
                  </span>
                  {isActive && (
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-bold"
                      style={{ backgroundColor: card.accentHex, color: card.isDark ? "#1C1C1C" : "#F7F4EE" }}
                      aria-label="Selected"
                    >
                      ✓
                    </span>
                  )}
                </div>

                {/* Framed / full-bleed illustrated artwork */}
                <div
                  className={`relative my-2 flex-1 overflow-hidden ${frameShape} ${
                    card.isDark ? "ring-1 ring-white/10" : "ring-1 ring-black/10"
                  }`}
                >
                  <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                    <CategoryArt card={card} />
                  </svg>
                </div>

                {/* Bottom row: title + explore button */}
                <div className="relative z-10 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold leading-tight">{card.title}</p>
                    <p
                      className={`truncate font-[family-name:var(--font-mono)] text-[10px] ${
                        card.isDark ? "text-[#F7F4EE]/60" : "text-[#1C1C1C]/55"
                      }`}
                    >
                      {cueValue(card, selectedCue)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectCard(card)}
                    aria-label={`Explore ${card.title}`}
                    style={{ "--accent-bg": card.accentHex } as CSSProperties}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C1C1C] text-[#F7F4EE] transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[var(--accent-bg)]"
                  >
                    <span className="text-xs">▶</span>
                  </button>
                </div>
              </article>

              {/* Active-state accent underline, sitting just below the card */}
              {isActive && (
                <span
                  className="absolute inset-x-3 bottom-0 h-1 rounded-full"
                  style={{ backgroundColor: card.accentHex }}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </section>

      {/* Sticky bottom category switcher */}
      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-[#1C1C1C]/10 bg-[#F7F4EE]/95 backdrop-blur"
        aria-label="Beer category switcher"
      >
        <div className="relative mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-6 py-3 pr-8">
          <span className="mr-3 flex shrink-0 items-center gap-2 rounded-full bg-[#1C1C1C] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#F7F4EE]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: beerCards.find((c) => c.category === selectedCategory)?.accentHex,
              }}
            />
            Feel: {selectedCategory}
          </span>

          {beerCards.map((card) => {
            const isActive = card.category === selectedCategory;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedCategory(card.category)}
                className={`flex shrink-0 flex-col items-start gap-0.5 rounded-full px-3 py-1.5 text-left transition-colors duration-200 ${
                  isActive ? "bg-[#1C1C1C] text-[#F7F4EE]" : "text-[#1C1C1C] hover:bg-[#1C1C1C]/5"
                }`}
              >
                <span className="flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: isActive ? "#F7F4EE" : card.accentHex }}
                  />
                  {card.category}
                </span>
                <span
                  className={`font-[family-name:var(--font-mono)] text-[9px] ${
                    isActive ? "text-[#F7F4EE]/60" : "text-[#1C1C1C]/40"
                  }`}
                >
                  {card.number}
                </span>
              </button>
            );
          })}

          {/* Decorative edge accent, echoes the active card's color */}
          <span
            className="absolute right-0 top-0 h-full w-1.5"
            style={{
              backgroundColor: beerCards.find((c) => c.category === selectedCategory)?.accentHex,
            }}
            aria-hidden="true"
          />
        </div>
      </nav>
    </main>
  );
}