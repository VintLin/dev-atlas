import type { CategoryId, FilterState, PrincipleItem } from "../types/atlas";

export function normalizeQuery(input: string): string {
  return input.trim().toLowerCase();
}

export function filterPrinciples(
  items: readonly PrincipleItem[],
  filter: FilterState
): PrincipleItem[] {
  const q = normalizeQuery(filter.query);

  return items.filter((item) => {
    if (filter.category !== "all" && item.categoryId !== filter.category) {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      item.name,
      item.englishName,
      item.tagline,
      item.code,
      item.mechanism,
      ...item.keywords
    ]
      .join(" ")
      .toLowerCase();

    return q.split(/\s+/).every((token) => haystack.includes(token));
  });
}

export function countByCategory(
  items: readonly PrincipleItem[]
): Record<CategoryId | "all", number> {
  const counts: Record<string, number> = { all: items.length };
  for (const item of items) {
    counts[item.categoryId] = (counts[item.categoryId] ?? 0) + 1;
  }
  return counts as Record<CategoryId | "all", number>;
}

export function getAdjacentPrincipleId(
  visibleItems: readonly PrincipleItem[],
  currentId: string | null,
  direction: -1 | 1
): string | null {
  if (!currentId || visibleItems.length <= 1) {
    return null;
  }
  const index = visibleItems.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return null;
  }
  const nextIndex = (index + direction + visibleItems.length) % visibleItems.length;
  return visibleItems[nextIndex]?.id ?? null;
}

export function parseInitialUrlState(
  validCategories: ReadonlySet<string>,
  validPrincipleIds: ReadonlySet<string>
): { category: CategoryId | "all"; query: string; selectedId: string | null } {
  if (typeof window === "undefined") {
    return { category: "all", query: "", selectedId: null };
  }
  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get("cat");
  const category: CategoryId | "all" =
    rawCat && validCategories.has(rawCat) ? (rawCat as CategoryId) : "all";
  const query = params.get("q") ?? "";

  const hashId = window.location.hash.replace(/^#/, "").trim();
  const queryCard = params.get("card")?.trim() ?? "";
  const candidate = hashId || queryCard;
  const selectedId = candidate && validPrincipleIds.has(candidate) ? candidate : null;

  return { category, query, selectedId };
}

export function buildShareUrl(principleId: string): string {
  if (typeof window === "undefined") {
    return `#${principleId}`;
  }
  const url = new URL(window.location.href);
  url.hash = principleId;
  url.searchParams.delete("card");
  return url.toString();
}
