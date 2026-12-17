# DevAtlas 协作约定（AGENTS.md）

## 项目定位

**DevAtlas** 是纯静态、无后端依赖的软件工程核心原则动态细线图谱（规划部署于 `https://vintlin.com/dev-atlas/`，仓库 `VintLin/dev-atlas`，主分支 `main`），完整收录 12 大类、120 个软件工程核心原则。

## 目录结构

```text
├── src/
│   ├── components/
│   │   ├── illustrations/   # 12 大类 × 10 项 = 120 个专属 vint-draw 风格动态 SVG 渲染器
│   │   ├── TopBar.tsx       # 极简顶栏（vintlin.com / DevAtlas、GitHub、明暗主题切换）
│   │   ├── FilterBar.tsx    # 单卡片搜索与 12 大类筛选条
│   │   ├── PrincipleCard.tsx# 对称细线卡片（内嵌离屏暂停动态 SVG）
│   │   └── PrincipleModal.tsx# Base UI 无障碍详情弹窗（键盘左右切换、URL 分享、权威文献）
│   ├── data/
│   │   ├── categories.ts    # 12 大类元数据（编号、中英文名、马卡龙语义色、本地研究路径）
│   │   ├── categories/      # cat01.ts ~ cat12.ts 全部 120 项结构化原则数据
│   │   └── principles.ts    # 120 项聚合导出
│   ├── lib/                 # 筛选检索、相邻切换、URL hash/query 同步、IntersectionObserver
│   ├── types/atlas.ts       # TypeScript 领域类型契约
│   ├── App.tsx              # 主页面状态编排
│   └── index.css            # vint-ui-design 与 vint-draw 双主题令牌及动效原语
├── docs/research/           # 通过 $ego-browser 实地检索沉淀的 12 份权威参考资料档案
├── assets/readme/           # README Hero SVG（vint-draw）与真实界面截图
└── tests/                   # Vitest 数据完整性、筛选/搜索/弹窗交互测试
```

## 开发与校验命令

```bash
npm run dev       # 启动本地开发服务器
npm run check     # TypeScript 严格类型检查
npm run test      # 运行 Vitest 数据完整性与 UI 交互测试
npm run build     # Vite 生产构建（base: "/dev-atlas/"）
```

## 改动约束

1. **保持 12 × 10 = 120 词条完整**：严禁遗漏或擅自删改词条；任何新增或修改必须同步 `docs/research/`、对应 `src/data/categories/catNN.ts` 与 `src/components/illustrations/catNN.tsx`。
2. **严格遵守 `$vint-ui-design` 与 `$vint-draw`**：浅色优先、明暗双主题自适应、字重仅限 `400` / `500`、填充与描边互斥、卡片离屏自动暂停动效并尊重 `prefers-reduced-motion`。
3. **保留 `base: "/dev-atlas/"`**：确保 GitHub Pages 子路径 `https://vintlin.com/dev-atlas/` 静态资源解析正确。
4. **交付前必跑全量验证**：执行 `npm run check && npm test && npm run build`。
