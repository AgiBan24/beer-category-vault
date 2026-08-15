"use client";

// src/components/community-overlay.tsx
// The "sub-community" a card opens into. No backend here — stories are
// kept in component state, seeded with two placeholder posts per brand
// so the wall never looks empty. Swap the local state for a real
// fetch/post once there's an API to talk to.

import { useState } from "react";
import type { BeerCardData } from "@/lib/beer-data";
import { CategoryArt } from "@/components/category-art";

interface Story {
  id: string;
  author: string;
  text: string;
}

const SEED_STORIES: Record<string, Story[]> = {
  ale: [
    { id: "s1", author: "阿凯", text: "周五加班后第一口，麦芽香一下就把疲惫冲散了。" },
    { id: "s2", author: "小鹿", text: "配烤串刚刚好，微苦回甘，喝完还想再开一瓶。" },
  ],
  ipa: [
    { id: "s1", author: "老王", text: "苦度很够劲，柚子香气冲鼻，夏天露台首选。" },
    { id: "s2", author: "Mia", text: "第一次尝试IPA就爱上了，松木香气太特别了。" },
  ],
  lager: [
    { id: "s1", author: "阿泽", text: "夜跑之后来一瓶，冰爽干净，完全不会腻。" },
    { id: "s2", author: "晴子", text: "聚餐必备款，谁喝都不会踩雷。" },
  ],
  pilsner: [
    { id: "s1", author: "Leo", text: "花香很淡雅，喝起来特别干净利落。" },
    { id: "s2", author: "小艾", text: "第一次约会点的酒，从此记住了这个味道。" },
  ],
  stout: [
    { id: "s1", author: "老陈", text: "冬夜壁炉旁配这瓶，像喝了一杯液体巧克力。" },
    { id: "s2", author: "阿远", text: "咖啡尾韵很惊艳，喝完舍不得刷牙。" },
  ],
  porter: [
    { id: "s1", author: "小柯", text: "焦糖香气很浓，配甜品完全不违和。" },
    { id: "s2", author: "阿泰", text: "码头风的名字很带感，喝起来也很有故事感。" },
  ],
  wheat: [
    { id: "s1", author: "圆圆", text: "香蕉丁香味很明显，女生朋友都超喜欢。" },
    { id: "s2", author: "阿信", text: "野餐时开一瓶，微醺又不上头。" },
  ],
  sour: [
    { id: "s1", author: "小夏", text: "酸度刚刚好，第一次喝酸啤就被圈粉了。" },
    { id: "s2", author: "阿柚", text: "樱桃香气太治愈，一个人也能喝完一整瓶。" },
  ],
  amber: [
    { id: "s1", author: "老赵", text: "焦糖麦芽味很扎实，配烧烤天下无敌。" },
    { id: "s2", author: "小雨", text: "颜色像琥珀一样好看，拍照也很出片。" },
  ],
  saison: [
    { id: "s1", author: "阿禾", text: "胡椒香气很特别，气泡感也很足，喝完超清爽。" },
    { id: "s2", author: "Nina", text: "农场风的名字很浪漫，适合夏日午后。" },
  ],
  barleywine: [
    { id: "s1", author: "老周", text: "度数很高，慢慢品才对味，像喝一小杯白兰地。" },
    { id: "s2", author: "阿岩", text: "存了半年才舍得开，果然没让我失望。" },
  ],
  special: [
    { id: "s1", author: "阿信", text: "每次配方都不一样，开瓶前永远有惊喜。" },
    { id: "s2", author: "小满", text: "酒窖藏酿系列从没让我踩过雷。" },
  ],
};

export function CommunityOverlay({
  card,
  collected,
  onToggleCollect,
  onClose,
}: {
  card: BeerCardData;
  collected: boolean;
  onToggleCollect: () => void;
  onClose: () => void;
}) {
  const [stories, setStories] = useState<Story[]>(SEED_STORIES[card.id] ?? []);
  const [draft, setDraft] = useState("");

  function submitStory() {
    const text = draft.trim();
    if (!text) return;
    setStories((prev) => [{ id: `local-${Date.now()}`, author: "我", text }, ...prev]);
    setDraft("");
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F4EE]" role="dialog" aria-modal="true">
      {/* Banner */}
      <div className="relative h-64 w-full overflow-hidden sm:h-80">
        <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <CategoryArt card={card} />
        </svg>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${card.illoBg} 0%, transparent 55%)`,
          }}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="关闭"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1C1C]/70 text-[#F7F4EE] backdrop-blur transition-colors hover:bg-[#1C1C1C]"
        >
          ✕
        </button>

        <button
          type="button"
          onClick={onToggleCollect}
          aria-pressed={collected}
          aria-label={collected ? "取消收藏瓶盖" : "收藏这个瓶盖"}
          className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium backdrop-blur transition-colors"
          style={{
            backgroundColor: collected ? card.accentHex : "rgba(28,28,28,0.55)",
            color: collected ? (card.isDark ? "#1C1C1C" : "#F7F4EE") : "#F7F4EE",
          }}
        >
          <span>{collected ? "✓" : "○"}</span>
          {collected ? "已收集瓶盖" : "收集瓶盖"}
        </button>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-6">
        <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[#8B5E34]">
          {card.number} · {card.category}
        </p>
        <h1 className="mt-1 text-3xl font-bold leading-tight">{card.title}</h1>
        <p className="mt-1 text-sm text-[#4A4640]">{card.brewery}</p>
        <p className="mt-4 text-base leading-relaxed text-[#3A362F]">{card.description}</p>

        {/* Stat chips */}
        <div className="mt-5 flex flex-wrap gap-2 font-[family-name:var(--font-mono)] text-xs">
          <span className="rounded-full bg-[#1C1C1C]/5 px-3 py-1.5">{card.ibu} IBU</span>
          <span className="rounded-full bg-[#1C1C1C]/5 px-3 py-1.5">{card.abv.toFixed(1)}% ABV</span>
          <span className="rounded-full bg-[#1C1C1C]/5 px-3 py-1.5">已收集到{card.uncaps}个瓶盖</span>
        </div>

        {/* Story wall */}
        <div className="mt-10">
          <h2 className="text-lg font-bold">微醺故事墙</h2>

          <div className="mt-3 flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitStory();
              }}
              placeholder="分享你和这瓶酒的故事…"
              className="flex-1 rounded-full border border-[#1C1C1C]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E34]"
            />
            <button
              type="button"
              onClick={submitStory}
              className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-[#F7F4EE] transition-opacity hover:opacity-90"
              style={{ backgroundColor: card.accentHex, color: card.isDark ? "#1C1C1C" : "#F7F4EE" }}
            >
              发布
            </button>
          </div>

          <ul className="mt-5 space-y-3">
            {stories.map((story) => (
              <li key={story.id} className="rounded-2xl border border-[#1C1C1C]/10 bg-white/70 p-4">
                <p className="text-sm font-semibold">{story.author}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#3A362F]">{story.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
