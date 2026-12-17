export type CategoryId =
  | "architecture"
  | "design-patterns"
  | "api-contracts"
  | "database"
  | "concurrency-cache"
  | "frontend"
  | "reliability"
  | "security"
  | "testing"
  | "observability"
  | "git-delivery"
  | "ai-coding";

export type AccentTone = "blue" | "amber" | "emerald" | "rose" | "violet";

export interface CategoryMeta {
  id: CategoryId;
  number: number;
  index: string;
  name: string;
  shortName: string;
  englishName: string;
  description: string;
  accent: AccentTone;
  researchFile: string;
}

export interface ReferenceLink {
  title: string;
  url: string;
  source: string;
  note: string;
}

export interface PrincipleExample {
  good: string;
  bad: string;
  scenario: string;
}

export interface PrincipleItem {
  id: string;
  code: string;
  categoryId: CategoryId;
  name: string;
  englishName: string;
  tagline: string;
  mechanism: string;
  example: PrincipleExample;
  pitfalls: string[];
  keywords: string[];
  researchRef: string;
  references: ReferenceLink[];
}

export interface FilterState {
  category: CategoryId | "all";
  query: string;
}
