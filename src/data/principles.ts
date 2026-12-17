import type { PrincipleItem } from "../types/atlas";
import { CAT01_PRINCIPLES } from "./categories/cat01";
import { CAT02_PRINCIPLES } from "./categories/cat02";
import { CAT03_PRINCIPLES } from "./categories/cat03";
import { CAT04_PRINCIPLES } from "./categories/cat04";
import { CAT05_PRINCIPLES } from "./categories/cat05";
import { CAT06_PRINCIPLES } from "./categories/cat06";
import { CAT07_PRINCIPLES } from "./categories/cat07";
import { CAT08_PRINCIPLES } from "./categories/cat08";
import { CAT09_PRINCIPLES } from "./categories/cat09";
import { CAT10_PRINCIPLES } from "./categories/cat10";
import { CAT11_PRINCIPLES } from "./categories/cat11";
import { CAT12_PRINCIPLES } from "./categories/cat12";

export const PRINCIPLES: readonly PrincipleItem[] = [
  ...CAT01_PRINCIPLES,
  ...CAT02_PRINCIPLES,
  ...CAT03_PRINCIPLES,
  ...CAT04_PRINCIPLES,
  ...CAT05_PRINCIPLES,
  ...CAT06_PRINCIPLES,
  ...CAT07_PRINCIPLES,
  ...CAT08_PRINCIPLES,
  ...CAT09_PRINCIPLES,
  ...CAT10_PRINCIPLES,
  ...CAT11_PRINCIPLES,
  ...CAT12_PRINCIPLES
];
