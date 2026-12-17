import { useCallback, useEffect, useMemo, useState } from "react";
import { FilterBar } from "./components/FilterBar";
import { PrincipleCard } from "./components/PrincipleCard";
import { PrincipleModal } from "./components/PrincipleModal";
import { TopBar, type Theme } from "./components/TopBar";
import { CATEGORIES, CATEGORY_MAP } from "./data/categories";
import { PRINCIPLES } from "./data/principles";
import {
  countByCategory,
  filterPrinciples,
  getAdjacentPrincipleId,
  parseInitialUrlState
} from "./lib/filter";
import type { CategoryId } from "./types/atlas";

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));
const VALID_PRINCIPLE_IDS = new Set<string>(PRINCIPLES.map((p) => p.id));

export function App() {
  const initialUrl = useMemo(
    () => parseInitialUrlState(VALID_CATEGORIES, VALID_PRINCIPLE_IDS),
    []
  );

  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    initialUrl.category
  );
  const [query, setQuery] = useState<string>(initialUrl.query);
  const [selectedId, setSelectedId] = useState<string | null>(initialUrl.selectedId);

  const categoryCounts = useMemo(() => countByCategory(PRINCIPLES), []);

  const visibleItems = useMemo(
    () => filterPrinciples(PRINCIPLES, { category: selectedCategory, query }),
    [selectedCategory, query]
  );

  const selectedItem = useMemo(
    () => (selectedId ? PRINCIPLES.find((item) => item.id === selectedId) ?? null : null),
    [selectedId]
  );

  const selectedVisibleIndex = useMemo(() => {
    if (!selectedId) return -1;
    return visibleItems.findIndex((item) => item.id === selectedId);
  }, [visibleItems, selectedId]);

  // Keep URL query & hash synced cleanly for sharing
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (selectedCategory === "all") {
      url.searchParams.delete("cat");
    } else {
      url.searchParams.set("cat", selectedCategory);
    }
    if (query.trim()) {
      url.searchParams.set("q", query.trim());
    } else {
      url.searchParams.delete("q");
    }
    url.searchParams.delete("card");
    url.hash = selectedId ? `#${selectedId}` : "";
    window.history.replaceState(null, "", url.toString());
  }, [selectedCategory, query, selectedId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "").trim();
      setSelectedId(id && VALID_PRINCIPLE_IDS.has(id) ? id : null);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      if (typeof document !== "undefined") {
        document.documentElement.dataset.theme = next;
        document.documentElement.classList.toggle("dark", next === "dark");
      }
      try {
        localStorage.setItem("devatlas:theme", next);
      } catch {
        // Ignore private browsing storage restrictions
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback(
    (direction: -1 | 1) => {
      const pool = selectedVisibleIndex >= 0 ? visibleItems : PRINCIPLES;
      const nextId = getAdjacentPrincipleId(pool, selectedId, direction);
      if (nextId) {
        setSelectedId(nextId);
      }
    },
    [selectedVisibleIndex, visibleItems, selectedId]
  );

  const activeCategoryMeta =
    selectedCategory === "all" ? null : CATEGORY_MAP[selectedCategory];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--body)]">
      <TopBar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        totalCount={PRINCIPLES.length}
      />

      <main className="mx-auto max-w-[1080px] space-y-6 px-5 pt-8 pb-16 sm:px-8 sm:pt-10">
        {/* Editorial Intro */}
        <section className="space-y-2">
          <h1 className="m-0 text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
            软件工程核心原则图谱
          </h1>
          <p className="m-0 max-w-[44rem] text-[14.5px] leading-[1.75] text-[var(--body)]">
            按 <span className="ds-marker-inline">12 大工程领域 · 120 个核心机制</span> 组织的动态细线图鉴。点击任意卡片展开原理解析、正反例、边界误区与权威文献，按{" "}
            <kbd className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--ink)]">
              /
            </kbd>{" "}
            快速检索。
          </p>
        </section>

        {/* Single-card Filter & Search */}
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          counts={categoryCounts}
          visibleCount={visibleItems.length}
          totalCount={PRINCIPLES.length}
        />

        {/* Active category quiet caption */}
        {activeCategoryMeta && (
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-0.5">
            <div className="flex items-baseline gap-2">
              <span className="ds-section-label text-[12px]">
                {activeCategoryMeta.index}
              </span>
              <span className="text-[14px] font-medium text-[var(--ink)]">
                {activeCategoryMeta.name}
              </span>
              <span className="ds-section-label hidden text-[11.5px] sm:inline">
                {activeCategoryMeta.englishName}
              </span>
            </div>
            <p className="m-0 text-[13px] text-[var(--muted)]">
              {activeCategoryMeta.description}
            </p>
          </div>
        )}

        {/* Responsive 3-column symmetric grid */}
        {visibleItems.length > 0 ? (
          <section
            aria-label="软件工程原则列表"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleItems.map((item) => (
              <PrincipleCard key={item.id} item={item} onSelect={setSelectedId} />
            ))}
          </section>
        ) : (
          <section className="ds-frame px-6 py-14 text-center">
            <p className="m-0 text-[15px] font-medium text-[var(--ink)]">
              未找到匹配的工程原则
            </p>
            <p className="mt-1.5 mb-4 text-[13.5px] text-[var(--muted)]">
              尝试切换关键词（如“缓存”“索引”“限流”“幂等”）或重置分类筛选。
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="ds-btn-ghost"
              data-variant="bordered"
            >
              查看全部 120 项原则
            </button>
          </section>
        )}
      </main>

      <PrincipleModal
        item={selectedItem}
        currentIndex={selectedVisibleIndex >= 0 ? selectedVisibleIndex : -1}
        totalVisible={selectedVisibleIndex >= 0 ? visibleItems.length : PRINCIPLES.length}
        onClose={() => setSelectedId(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
