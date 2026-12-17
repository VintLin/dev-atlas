import { fireEvent, render, screen, within } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../src/App";
import { hasPrincipleIllustration, ILLUSTRATION_MAP } from "../src/components/illustrations";
import { CATEGORIES } from "../src/data/categories";
import { PRINCIPLES } from "../src/data/principles";
import { countByCategory, filterPrinciples, getAdjacentPrincipleId } from "../src/lib/filter";

const PROJECT_ROOT = path.resolve(import.meta.dirname, "..");

describe("DevAtlas 数据完整性与本地研究映射", () => {
  it("完整收录 12 大类 × 10 词条 = 120 个软件工程原则且 ID / Code 唯一", () => {
    expect(CATEGORIES).toHaveLength(12);
    expect(PRINCIPLES).toHaveLength(120);

    const ids = new Set(PRINCIPLES.map((item) => item.id));
    const codes = new Set(PRINCIPLES.map((item) => item.code));
    expect(ids.size).toBe(120);
    expect(codes.size).toBe(120);

    const counts = countByCategory(PRINCIPLES);
    expect(counts.all).toBe(120);
    for (const category of CATEGORIES) {
      expect(counts[category.id]).toBe(10);
    }
  });

  it("每项词条均映射至真实存在的 docs/research 本地研究档案与锚点，并含权威参考链接", () => {
    const fileCache = new Map<string, string>();

    for (const item of PRINCIPLES) {
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.englishName.trim().length).toBeGreaterThan(0);
      expect(item.tagline.trim().length).toBeGreaterThan(0);
      expect(item.mechanism.trim().length).toBeGreaterThan(30);
      expect(item.example.good.trim().length).toBeGreaterThanOrEqual(8);
      expect(item.example.bad.trim().length).toBeGreaterThanOrEqual(8);
      expect(item.example.scenario.trim().length).toBeGreaterThanOrEqual(8);
      expect(item.pitfalls.length).toBeGreaterThanOrEqual(2);
      expect(item.references.length).toBeGreaterThanOrEqual(2);

      for (const ref of item.references) {
        expect(ref.title.trim().length).toBeGreaterThan(0);
        expect(ref.source.trim().length).toBeGreaterThan(0);
        expect(ref.url).toMatch(/^https?:\/\//);
      }

      const [relPath, anchor] = item.researchRef.split("#");
      expect(relPath).toMatch(/^docs\/research\/\d{2}-.+\.md$/);
      expect(anchor).toBe(item.id);

      let content = fileCache.get(relPath);
      if (content === undefined) {
        const absPath = path.join(PROJECT_ROOT, relPath);
        expect(fs.existsSync(absPath)).toBe(true);
        content = fs.readFileSync(absPath, "utf8");
        fileCache.set(relPath, content);
      }
      expect(content).toContain(`id="${anchor}"`);
    }
  });

  it("120 项词条均拥有专属动态 vint-draw SVG 渲染器（无回退占位）", () => {
    expect(Object.keys(ILLUSTRATION_MAP)).toHaveLength(120);
    for (const item of PRINCIPLES) {
      expect(hasPrincipleIllustration(item.id)).toBe(true);
    }
  });
});

describe("筛选、检索与相邻导航逻辑", () => {
  it("支持按大类、中文名、英文原名与简述多词检索", () => {
    const byCat = filterPrinciples(PRINCIPLES, {
      category: "concurrency-cache",
      query: ""
    });
    expect(byCat).toHaveLength(10);

    const byChinese = filterPrinciples(PRINCIPLES, {
      category: "all",
      query: "熔断"
    });
    expect(byChinese.some((item) => item.id === "circuit-breaker")).toBe(true);

    const byEnglish = filterPrinciples(PRINCIPLES, {
      category: "all",
      query: "ACID"
    });
    expect(byEnglish.some((item) => item.id === "acid-transactions")).toBe(true);

    const byTagline = filterPrinciples(PRINCIPLES, {
      category: "all",
      query: "304"
    });
    expect(byTagline.some((item) => item.id === "conditional-etag")).toBe(true);
  });

  it("相邻切换在首尾循环无缝衔接", () => {
    const subset = PRINCIPLES.slice(0, 3);
    expect(getAdjacentPrincipleId(subset, subset[0].id, -1)).toBe(subset[2].id);
    expect(getAdjacentPrincipleId(subset, subset[2].id, 1)).toBe(subset[0].id);
    expect(getAdjacentPrincipleId(subset, subset[0].id, 1)).toBe(subset[1].id);
  });
});

describe("首页网格与详情弹窗交互", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
    document.documentElement.dataset.theme = "light";
    document.documentElement.classList.remove("dark");
  });

  it("默认渲染全部 120 张卡片，并支持按分类与关键词实时筛选", () => {
    render(<App />);
    const cards = document.querySelectorAll("[data-principle-id]");
    expect(cards).toHaveLength(120);

    const searchInput = screen.getByLabelText("搜索软件工程原则");
    fireEvent.change(searchInput, { target: { value: "布隆过滤器" } });
    const filteredCards = document.querySelectorAll("[data-principle-id]");
    expect(filteredCards.length).toBeGreaterThanOrEqual(1);
    expect(filteredCards.length).toBeLessThan(10);
    expect(screen.getByText("布隆过滤器")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "重置筛选" }));
    expect(document.querySelectorAll("[data-principle-id]")).toHaveLength(120);

    const aiCategoryBtn = screen.getByRole("radio", { name: /AI 编程/ });
    fireEvent.click(aiCategoryBtn);
    expect(document.querySelectorAll("[data-principle-id]")).toHaveLength(10);
  });

  it("点击卡片弹出详情弹窗，支持左右键切换与 Esc 关闭，并更新 URL Hash", () => {
    render(<App />);

    const card = document.querySelector(
      '[data-principle-id="single-responsibility"]'
    ) as HTMLButtonElement;
    expect(card).toBeTruthy();
    fireEvent.click(card);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("单一职责")).toBeInTheDocument();
    expect(within(dialog).getByText("核心原理解析")).toBeInTheDocument();
    expect(within(dialog).getByText("权威参考文章")).toBeInTheDocument();
    expect(window.location.hash).toBe("#single-responsibility");

    // Keyboard right arrow navigates to next principle
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(within(dialog).getByText("关注点分离")).toBeInTheDocument();
    expect(window.location.hash).toBe("#separation-of-concerns");

    // Keyboard left arrow navigates back
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(within(dialog).getByText("单一职责")).toBeInTheDocument();

    // Close button closes dialog cleanly
    fireEvent.click(screen.getByLabelText("关闭详情弹窗（Esc）"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.location.hash).toBe("");
  });

  it("支持明暗主题切换并同步 html.dark 与 data-theme", () => {
    render(<App />);
    const toggleBtn = screen.getByLabelText("切换到深色主题");
    fireEvent.click(toggleBtn);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(screen.getByLabelText("切换到浅色主题")).toBeInTheDocument();
  });
});
