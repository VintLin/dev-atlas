import type { ReactElement } from "react";
import { CAT01_ILLUSTRATIONS } from "./cat01";
import { CAT02_ILLUSTRATIONS } from "./cat02";
import { CAT03_ILLUSTRATIONS } from "./cat03";
import { CAT04_ILLUSTRATIONS } from "./cat04";
import { CAT05_ILLUSTRATIONS } from "./cat05";
import { CAT06_ILLUSTRATIONS } from "./cat06";
import { CAT07_ILLUSTRATIONS } from "./cat07";
import { CAT08_ILLUSTRATIONS } from "./cat08";
import { CAT09_ILLUSTRATIONS } from "./cat09";
import { CAT10_ILLUSTRATIONS } from "./cat10";
import { CAT11_ILLUSTRATIONS } from "./cat11";
import { CAT12_ILLUSTRATIONS } from "./cat12";

export type IllustrationRenderer = () => ReactElement;

export const ILLUSTRATION_MAP: Record<string, IllustrationRenderer> = {
  ...CAT01_ILLUSTRATIONS,
  ...CAT02_ILLUSTRATIONS,
  ...CAT03_ILLUSTRATIONS,
  ...CAT04_ILLUSTRATIONS,
  ...CAT05_ILLUSTRATIONS,
  ...CAT06_ILLUSTRATIONS,
  ...CAT07_ILLUSTRATIONS,
  ...CAT08_ILLUSTRATIONS,
  ...CAT09_ILLUSTRATIONS,
  ...CAT10_ILLUSTRATIONS,
  ...CAT11_ILLUSTRATIONS,
  ...CAT12_ILLUSTRATIONS
};

export function hasPrincipleIllustration(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(ILLUSTRATION_MAP, id);
}

export function renderPrincipleIllustration(id: string): ReactElement {
  const renderer = ILLUSTRATION_MAP[id];
  if (!renderer) {
    throw new Error(`Missing illustration renderer for principle: ${id}`);
  }
  return renderer();
}
