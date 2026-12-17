import { ArrowUpRight } from "lucide-react";
import { CATEGORY_MAP } from "../data/categories";
import type { PrincipleItem } from "../types/atlas";
import { IllustrationStage } from "./IllustrationStage";

interface PrincipleCardProps {
  item: PrincipleItem;
  onSelect: (id: string) => void;
}

export function PrincipleCard({ item, onSelect }: PrincipleCardProps) {
  const category = CATEGORY_MAP[item.categoryId];

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      data-principle-id={item.id}
      className="ds-frame group flex h-full w-full cursor-pointer flex-col text-left hover:-translate-y-0.5 hover:border-[var(--line-strong)]"
    >
      <div className="w-full border-b border-[var(--line)]">
        <IllustrationStage principleId={item.id} title={item.name} />
      </div>

      <div className="flex flex-1 flex-col gap-2 px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="ds-section-label text-[11px]">{item.code}</span>
          <span
            className={`inline-flex items-center rounded-[var(--radius-sm)] px-1.5 py-0.5 text-[11px] font-medium leading-none ds-macaron-${category.accent}`}
          >
            {category.shortName}
          </span>
        </div>

        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="m-0 text-[15px] font-medium leading-[1.35] tracking-[-0.01em] text-[var(--ink)]">
              {item.name}
            </h2>
            <p className="ds-section-label mt-0.5 truncate text-[11.5px]">
              {item.englishName}
            </p>
          </div>
          <ArrowUpRight
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[var(--subtle)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]"
          />
        </div>

        <p className="m-0 line-clamp-2 text-[13.5px] leading-[1.6] text-[var(--body)]">
          {item.tagline}
        </p>
      </div>
    </button>
  );
}
