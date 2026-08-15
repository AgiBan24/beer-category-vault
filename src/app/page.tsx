"use client";

// src/app/page.tsx
// 精酿社区 (Beer Category Vault)
//
// Each card is the front door to a brand's sub-community: tap the card
// (not the collect button) to open it full-screen. The top-right badge
// is now a per-user "I've had this one" toggle, not a selection marker —
// so it shows on every card, all the time, independent of which category
// is highlighted in the bottom bar.

import { useMemo, useState } from "react";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import {
  beerCards,
  COMPARISON_CUES,
  type BeerCardData,
  type ComparisonCue,
} from "@/lib/beer-data";
import { CategoryArt } from "@/components/category-art";
import { CommunityOverlay } from "@/components/community-overlay";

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
      return `已收集到${card.uncaps}个瓶盖`;
  }
}

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState<string>(beerCards[0].category);
  const [selectedCue, setSelectedCue] = useState<ComparisonCue>("Success / Uncap");
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [collected, setCollected] = useState<Set<string>>(new Set());

  const orderedCards = useMemo(() => {
    // The active style floats to the front of the grid; everything else
    // keeps its shelf order. This is the "update" the bottom bar triggers,
    // instead of emptying the grid down to a single card.
    const active = beerCards.find((c) => c.category === selectedCategory);
    if (!active) return beerCards;
    return [active, ...beerCards.filter((c) => c.id !== active.id)];
  }, [selectedCategory]);

  const openedCard = openedId ? beerCards.find((c) => c.id === openedId) ?? null : null;

  function toggleCollected(id: string) {
    setCollected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <main
      className={`${display.variable} ${mono.variable} min-h-screen bg-[#F7F4EE] font-[family-name:var(--font-display)] text-[#1C1C1C] pb-28`}
    >
      {/* Header */}
      <header className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-12 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.05em] text-[#8B5E34]">
            精酿社区
          </p>
          <p className="mt-2 text-lg leading-snug text-[#4A4640] sm:text-xl">
            点击精酿品类，分享微醺故事！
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
          const isActive = card.category === selectedCategory;
          const isCollected = collected.has(card.id);
          const frameShape = card.shape === "circle" ? "rounded-full" : "rounded-xl";

          return (
            <div key={card.id} className="relative pb-2">
              <article
                onClick={() => {
                  setSelectedCategory(card.category);
                  setOpenedId(card.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedCategory(card.category);
                    setOpenedId(card.id);
                  }
                }}
                aria-label={`进入 ${card.title} 社区`}
                className={`group relative flex aspect-[3/4] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border-2 ${card.cardBgClass} ${card.borderColor} p-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8B5E34] ${
                  card.isDark ? "text-[#F7F4EE]" : "text-[#1C1C1C]"
                }`}
              >
                {/* Top row: index badge + collect-cap toggle */}
                <div className="relative z-10 flex items-start justify-between">
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] ${
                      card.isDark ? "bg-white/10" : "bg-black/5"
                    }`}
                  >
                    {card.number}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCollected(card.id);
                    }}
                    aria-pressed={isCollected}
                    aria-label={isCollected ? `取消收集 ${card.title} 的瓶盖` : `收集 ${card.title} 的瓶盖`}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-bold transition-colors"
                    style={{
                      backgroundColor: isCollected ? card.accentHex : card.isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)",
                      color: isCollected ? (card.isDark ? "#1C1C1C" : "#F7F4EE") : card.isDark ? "#F7F4EE" : "#1C1C1C",
                    }}
                  >
                    {isCollected ? "✓" : "○"}
                  </button>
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

                {/* Bottom row: title + cue readout */}
                <div className="relative z-10 min-w-0">
                  <p className="truncate text-sm font-bold leading-tight">{card.title}</p>
                  <p
                    className={`truncate font-[family-name:var(--font-mono)] text-[10px] ${
                      card.isDark ? "text-[#F7F4EE]/60" : "text-[#1C1C1C]/55"
                    }`}
                  >
                    {cueValue(card, selectedCue)}
                  </p>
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

      {/* Full-screen sub-community */}
      {openedCard && (
        <CommunityOverlay
          card={openedCard}
          collected={collected.has(openedCard.id)}
          onToggleCollect={() => toggleCollected(openedCard.id)}
          onClose={() => setOpenedId(null)}
        />
      )}
    </main>
  );
}
