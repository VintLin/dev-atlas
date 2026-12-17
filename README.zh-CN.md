<p align="right">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="DevAtlas：12 大类 120 个软件工程核心原则动态细线图谱">
</p>

<p align="center">
  <a href="https://vintlin.com/dev-atlas/"><img src="https://img.shields.io/badge/在线访问-vintlin.com%2Fdev--atlas-2563EB?style=flat-square" alt="在线访问"></a>
  <img src="https://img.shields.io/badge/原则总数-120-0F172A?style=flat-square" alt="120 个软件工程核心原则">
  <img src="https://img.shields.io/badge/React-19-646CFF?style=flat-square" alt="React 19">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-059669?style=flat-square" alt="MIT 开源协议"></a>
</p>

**DevAtlas** 是一份覆盖 **12 大领域、120 个软件工程核心原则**的交互式动态细线图谱——从架构解耦、设计模式、接口契约、数据库优化到高并发缓存、容错安全、可观测性与 AI 编程上下文控制，每条原则均配有专属动态原理图、正反例对比、常见边界误区与权威参考文章。在线体验：**[vintlin.com/dev-atlas](https://vintlin.com/dev-atlas/)**。

## 界面预览

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/preview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/preview-light.png" />
    <img src="./assets/readme/preview-light.png" width="100%" alt="DevAtlas 主界面：单卡片检索筛选条与 120 张动态细线原则卡片网格">
  </picture>
</p>

<p align="center">
  <img src="./assets/readme/modal-preview.png" width="100%" alt="DevAtlas 原则详情弹窗：放大展示熔断机制动态原理图、核心原理解析、正反例对比与权威文献">
</p>

## 核心功能

- **12 大类 × 10 词条（完整 120 项）**：系统覆盖软件架构、经典设计模式、接口契约、数据库查询、高并发缓存、前端工程、系统容错、安全攻防、测试体系、可观测性、Git 协作运维与 AI 编程上下文控制。
- **120 张专属动态细线原理图**：每张卡片内嵌贴合机制本身的动态 SVG 图解（如令牌桶发放、熔断跳闸、最左前缀匹配、全链路追踪瀑布图），自动适配浅色与深色双主题。
- **离屏暂停与无障碍动效降级**：借助 `IntersectionObserver` 与页面可见性监听自动暂停视口外及后台标签页的 SVG 动效，并严格响应 `prefers-reduced-motion`，确保 120 张卡片流畅滚动。
- **实时多词检索与分类筛选**：支持按 `/` 快速聚焦搜索框，同时匹配中文名、英文原名、一句话本质与技术关键词，并可一键按 12 大类筛选。
- **沉浸式详情弹窗与直链分享**：点击任意卡片展开放大动效（支持手动暂停/播放）、核心原理、正反例与落地场景、常见误区及可点击跳转的权威参考链接；支持 `←` / `→` 切换相邻原则、`Esc` 关闭与 URL Hash 直达分享（如 `#circuit-breaker`）。

## 快速开始

安装依赖并启动本地开发服务器：

```bash
npm install
npm run dev
```

运行 TypeScript 类型检查、120 项完整性与交互单测，以及生产构建：

```bash
npm run check
npm test
npm run build
```

## 架构与文档

DevAtlas 为纯静态前端应用，无后端依赖，已预设 `base: "/dev-atlas/"` 以适配 GitHub Pages 子路径部署（规划路径 `https://vintlin.com/dev-atlas/`）。

- **技术栈**：React 19、TypeScript 5.8、Vite 6、Tailwind CSS v4、`@base-ui/react`、`lucide-react`、自托管 `Inter Variable` + `DM Mono` 字体与 Vitest。
- **本地研究档案**：全部 120 个词条的实地检索记录与权威链接沉淀于 [`docs/research/INDEX.md`](./docs/research/INDEX.md)（共 12 份分类档案 `01-architecture.md` ~ `12-ai-coding.md`）。
- **项目协作规范**：详见 [`AGENTS.md`](./AGENTS.md)。

## Star History

<a href="https://www.star-history.com/#VintLin/dev-atlas&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/dev-atlas&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/dev-atlas&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/dev-atlas&type=Date" />
 </picture>
</a>

## 开源协议

MIT License — 详见 [`LICENSE`](./LICENSE)。
