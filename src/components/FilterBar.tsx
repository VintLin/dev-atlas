import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { CATEGORIES } from "../data/categories";
import type { CategoryId } from "../types/atlas";

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedCategory: CategoryId | "all";
  onCategoryChange: (category: CategoryId | "all") => void;
  counts: Record<CategoryId | "all", number>;
  visibleCount: number;
  totalCount: number;
}

export function FilterBar({
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  counts,
  visibleCount,
  totalCount
}: FilterBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const hasFilter = selectedCategory !== "all" || query.trim().length > 0;

  return (
    <section aria-label="筛选与搜索" className="ds-frame">
      <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
        <div className="relative flex-1">
          <Search
            size={15}
            strokeWidth={1.6}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="搜索软件工程原则"
            placeholder="搜索中英文原则名、机制关键词或场景（如：幂等、索引、熔断、ACID、SSE）"
            className="ds-input !pl-9 !pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="清空搜索词"
              className="absolute top-1/2 right-2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <X size={14} strokeWidth={1.6} />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="ds-section-label text-[12px]">
            显示 <span className="text-[var(--ink)]">{visibleCount}</span> / {totalCount}
          </span>
          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                onCategoryChange("all");
                onQueryChange("");
              }}
              className="ds-btn-ghost"
              data-variant="bordered"
            >
              重置筛选
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--line)] px-4 py-3 sm:px-5">
        <div
          role="radiogroup"
          aria-label="按大类筛选"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            role="radio"
            aria-checked={selectedCategory === "all"}
            data-selected={selectedCategory === "all"}
            onClick={() => onCategoryChange("all")}
            className="ds-choice"
          >
            <span>全部</span>
            <span className="ds-section-label text-[11px]">{counts.all ?? totalCount}</span>
          </button>

          {CATEGORIES.map((category) => {
            const selected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="radio"
                aria-checked={selected}
                data-selected={selected}
                onClick={() => onCategoryChange(category.id)}
                className="ds-choice"
              >
                <span className="ds-section-label text-[11px]">{category.index}</span>
                <span>{category.shortName}</span>
                <span className="ds-section-label text-[11px]">
                  {counts[category.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
