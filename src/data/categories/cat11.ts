import type { PrincipleItem } from "../../types/atlas";

export const CAT11_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "atomic-commits",
    code: "11.01",
    categoryId: "git-delivery",
    name: "原子化提交",
    englishName: "Atomic Commits",
    tagline: "一次 Commit 只做一件完整小事，回滚不伤无辜",
    mechanism:
      "原子化提交要求每次 Git Commit 只承载一个内聚、完整的逻辑变更，且提交后仓库依然可编译、测试全绿。它让历史记录成为清晰的因果演进账本：当线上出现回归时，团队可以用 git bisect 精准二分定位罪魁祸首，并通过 git revert 单独撤销该次提交，而不必在混杂的巨型补丁中手工剥离无辜业务代码；配合 Conventional Commits 规范还能自动推导版本号与生成 Changelog。",
    example: {
      good: "用 git add -p 将工作区拆分为 3 个独立提交：refactor(auth): 提取 token 解析工具、fix(auth): 修复过期时间毫秒换算误差、test(auth): 补充过期边界单测。",
      bad: "连续开发三天后把代码格式化、目录重命名、依赖升级与线上 Bug 修复统统塞进一条 'update stuff' 的 2000 行大提交。",
      scenario:
        "大促前夕支付回调出现偶发超时，值班工程师用 git bisect 快速锁定 5 天前某条独立性能优化提交，执行单条 git revert 在 2 分钟内安全止血，丝毫未波及同期上线的优惠券功能。"
    },
    pitfalls: [
      "过度切碎到“改一半函数就提交”，导致中间提交无法通过编译或单测，反而破坏 git bisect 自动排障能力。",
      "提交信息只写 'fix bug' 或复述代码 diff，没有说明改动原因与影响范围，数月后排查上下文完全断裂。"
    ],
    keywords: [
      "Git Commit",
      "Conventional Commits",
      "git bisect",
      "git revert",
      "代码回滚",
      "提交规范"
    ],
    researchRef: "docs/research/11-git-delivery.md#atomic-commits",
    references: [
      {
        title: "Conventional Commits",
        url: "https://www.conventionalcommits.org/en/v1.0.0/",
        source: "conventionalcommits.org",
        note: "约定式提交规范，赋予 Commit 人机可读语义并与自动化发布流程无缝衔接。"
      },
      {
        title: "How to Write a Git Commit Message",
        url: "https://cbea.ms/git-commit/",
        source: "cbea.ms",
        note: "Chris Beams 经典指南，总结高质量提交信息的七条黄金法则与可维护历史实践。"
      }
    ]
  },
  {
    id: "semantic-versioning",
    code: "11.02",
    categoryId: "git-delivery",
    name: "语义化版本",
    englishName: "Semantic Versioning (SemVer)",
    tagline: "主次修订号严格对应破坏更新、新功能与修 Bug",
    mechanism:
      "语义化版本用 MAJOR.MINOR.PATCH 三段式编号向所有下游调用方传递明确的兼容性契约：只有破坏向后兼容的公开 API 变更才递增主版本号（MAJOR）；向下兼容的新增能力递增次版本号（MINOR）；向下兼容的缺陷修复仅递增修订号（PATCH）。一旦某版本发布便不可原地篡改，使包管理器与工程师都能依据版本号可靠评估升级风险。",
    example: {
      good: "组件库新增 size='xl' 参数发布 2.4.0；修复键盘聚焦缺陷发布 2.4.1；移除废弃的 type 属性并改名为 variant 时升至 3.0.0 并附迁移指南。",
      bad: "在 2.4.2 补丁版本中顺手删掉一个导出的工具函数，或悄悄修改接口默认返回字段名，导致下游依赖 ^2.4.0 的项目构建集体崩溃。",
      scenario:
        "团队维护内部 SDK 供 20 余个业务服务接入，严格遵守 SemVer 后，各业务方 CI 可放心自动升级次版本与安全补丁，同时自动拦截主版本破坏性升级等待排期迁移。"
    },
    pitfalls: [
      "没有清晰界定哪些属于“公开 API”，内部实现重构时意外破坏了下游正在引用的导出路径或配置文件格式。",
      "产品已在生产被大量依赖却长期停留在 0.x.y 版本号逃避兼容性承诺，令使用方无所适从。"
    ],
    keywords: [
      "SemVer",
      "MAJOR.MINOR.PATCH",
      "版本管理",
      "向后兼容",
      "Breaking Change",
      "发布契约"
    ],
    researchRef: "docs/research/11-git-delivery.md#semantic-versioning",
    references: [
      {
        title: "Semantic Versioning 2.0.0",
        url: "https://semver.org/",
        source: "semver.org",
        note: "SemVer 2.0.0 官方完整规范，明确定义主次修订号、预发布标签与版本优先级规则。"
      },
      {
        title: "Software versioning",
        url: "https://en.wikipedia.org/wiki/Software_versioning",
        source: "en.wikipedia.org",
        note: "系统梳理主流软件版本号体系，对比语义化版本、日历版本与兼容性表达方式。"
      }
    ]
  },
  {
    id: "feature-flags",
    code: "11.03",
    categoryId: "git-delivery",
    name: "特性开关",
    englishName: "Feature Flags / Toggles",
    tagline: "新功能先上线默认关着，按白名单随时开关免重发",
    mechanism:
      "特性开关通过运行时配置判断将“代码部署（Deployment）”与“功能发布（Release）”彻底解耦。尚未完全就绪的新功能可以安全合入主干并随正常节奏上线但默认关闭，避免长生命周期分支合并地狱；待发布窗口到来时，按用户白名单、租户或流量比例动态放开，若出现异常可在秒级关闭开关止血而无需重新打包回滚。",
    example: {
      good: "使用 OpenFeature 抽象层读取 checkout_v2_enabled 开关，上线默认关闭，先对内部员工与 2% 灰度商户放开，监控稳定后全量开启并在两周后清理旧分支代码。",
      bad: "为避免未完成功能暴露，在独立特性分支滞留 6 周才合并，或上线后加了几十个开关却从不清理，导致业务逻辑布满无法推断组合状态的僵尸 if 分支。",
      scenario:
        "大促前上线新版推荐算法，同时埋入 Ops 降级开关；当峰值 QPS 逼近算力上限时，运维一键切回轻量兜底策略，零发版保住主交易链路。"
    },
    pitfalls: [
      "发布型开关上线全量后忘记下线清理，长期堆积形成技术债甚至某天因配置误操作唤醒早已腐烂的旧逻辑。",
      "缺乏安全的本地静态默认值与降级兜底，配置中心网络抖动时引发核心业务大面积异常。",
      "把多个毫无关联的模块绑在同一个粗粒度开关上，导致无法独立控制单一功能的启停。"
    ],
    keywords: [
      "Feature Flags",
      "Feature Toggles",
      "OpenFeature",
      "暗发布",
      "Kill Switch",
      "主干开发"
    ],
    researchRef: "docs/research/11-git-delivery.md#feature-flags",
    references: [
      {
        title: "Feature Toggles (aka Feature Flags)",
        url: "https://martinfowler.com/articles/feature-toggles.html",
        source: "martinfowler.com",
        note: "Martin Fowler 对特性开关四大分类、生命周期管理与复杂度控制策略的系统阐述。"
      },
      {
        title: "Introduction | OpenFeature",
        url: "https://openfeature.dev/docs/reference/intro/",
        source: "openfeature.dev",
        note: "CNCF 厂商中立特性开关开放规范，介绍如何以标准 SDK 解耦业务代码与开关后端。"
      }
    ]
  },
  {
    id: "continuous-integration",
    code: "11.04",
    categoryId: "git-delivery",
    name: "持续集成 CI",
    englishName: "Continuous Integration (CI)",
    tagline: "每次提代码自动跑编译、规范检查和全量测试",
    mechanism:
      "持续集成要求每位团队成员至少每日将小步改动合并至共享主干，并由自动化流水线对每次 Push 与 PR 即时执行静态规范检查、类型编译、构建与测试验证。通过把集成摩擦与缺陷暴露从“发版前夜的大合并”前置到“每次提交后的几分钟内”，主干分支得以时刻保持可发布状态。",
    example: {
      good: "在 GitHub Actions 配置快速失败流水线：并发执行 lint、tsc --noEmit、vitest 与生产 build，并设为分支保护必需门禁，3 分钟内给出红绿灯反馈。",
      bad: "虽然配了 CI 脚本，但团队习惯开两周长分支最后一口气合并，或因用例动辄超时 40 分钟且频繁偶发失败，大家养成了直接跳过检查强合主干的习惯。",
      scenario:
        "多团队协同开发同一个 Monorepo，每次 PR 触发增量 CI 验证公共包契约与下游构建，提前拦截了一次破坏下游组件库编译的字段更名。"
    },
    pitfalls: [
      "流水线运行过慢或充斥不稳定（Flaky）测试，破坏开发者信任，导致“红灯麻木”与无脑重试。",
      "主干构建失败后无人第一时间认领修复，反而继续在其上提交新代码，使故障雪球越滚越大。"
    ],
    keywords: [
      "Continuous Integration",
      "CI/CD",
      "GitHub Actions",
      "自动化流水线",
      "质量门禁",
      "主干集成"
    ],
    researchRef: "docs/research/11-git-delivery.md#continuous-integration",
    references: [
      {
        title: "Continuous Integration",
        url: "https://martinfowler.com/articles/continuousIntegration.html",
        source: "martinfowler.com",
        note: "Martin Fowler 经典奠基文章，阐明高频集成主干与快速自动化构建的核心价值。"
      },
      {
        title: "Understanding GitHub Actions - GitHub Docs",
        url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions",
        source: "docs.github.com",
        note: "GitHub Actions 官方概念文档，详解事件触发器、Workflow、Job 与 Runner 执行模型。"
      }
    ]
  },
  {
    id: "containerization",
    code: "11.05",
    categoryId: "git-delivery",
    name: "容器化封装",
    englishName: "Containerization (OCI / Docker)",
    tagline: "代码配环境打包成镜像，终结“我本地是好的”",
    mechanism:
      "容器化基于 OCI 标准镜像与 Linux Namespace / Cgroups 隔离机制，将应用程序、特定版本运行时、系统动态库及启动配置封装进同一份不可变分层制品。无论在开发者笔记本、CI 构建机还是生产 Kubernetes 节点，运行的都是逐字节一致的同一镜像，从根本上消除操作系统与依赖环境漂移。",
    example: {
      good: "采用多阶段 Dockerfile：构建阶段编译 TypeScript 与打包产物，运行阶段基于精简基础镜像仅拷贝编译产物并以非 root 用户启动，部署时固定镜像 SHA256 Digest。",
      bad: "在运维文档里写满 15 条手工安装 Node、Python 与系统字体的命令，或者把整个源码目录、开发依赖和 .env 密钥原封不动打进 2GB 的 :latest 镜像上线。",
      scenario:
        "账单导出服务在 macOS 本地渲染中文 PDF 正常，部署到某台缺少中文字体的 Linux 宿主机却全是方块乱码；改用 OCI 镜像锁定字体包与运行时后跨环境 100% 一致。"
    },
    pitfalls: [
      "在生产编排中引用浮动标签 :latest，导致扩缩容时不同副本拉取到不同版本镜像引发幽灵故障。",
      "未忽略构建上下文（缺少 .dockerignore）或在镜像层中残留下构建期密钥，造成镜像臃肿与安全泄漏。"
    ],
    keywords: [
      "Docker",
      "OCI 镜像",
      "容器化",
      "环境一致性",
      "多阶段构建",
      "云原生交付"
    ],
    researchRef: "docs/research/11-git-delivery.md#containerization",
    references: [
      {
        title: "What is a container? | Docker Learn",
        url: "https://docs.docker.com/get-started/docker-overview/",
        source: "docs.docker.com",
        note: "Docker 官方入门综述，清晰解释容器、镜像分层、Registry 与虚拟机的本质区别。"
      },
      {
        title: "Open Container Initiative",
        url: "https://opencontainers.org/",
        source: "opencontainers.org",
        note: "开放容器倡议官网，维护容器运行时、镜像格式与分发协议的工业标准规范。"
      }
    ]
  },
  {
    id: "infrastructure-as-code",
    code: "11.06",
    categoryId: "git-delivery",
    name: "基础设施即代码",
    englishName: "Infrastructure as Code (IaC)",
    tagline: "服务器、网络和权限全写进代码，可复制审计",
    mechanism:
      "基础设施即代码使用声明式配置文件（如 Terraform HCL、Pulumi）定义网络 VPC、计算节点、负载均衡、数据库与 IAM 权限，将全部基础设施纳入 Git 版本控制与 PR 审核流程。通过比对期望终态与实际状态（State）生成可预览的变更计划（Plan），既杜绝云控制台手工点选误差，也能分钟级复制出完全一致的测试与灾备环境。",
    example: {
      good: "将 VPC、子网、安全组与托管数据库抽象为版本化 Terraform 模块，所有变更必须提交 PR、由 CI 自动贴出 terraform plan 差异预览，评审通过后再自动 apply。",
      bad: "运维同学登录云控制台手工点击创建 30 项资源并顺手放宽安全组端口，半年后重建灾备环境时没人记得当初勾选过哪些隐藏配置。",
      scenario:
        "业务出海拓展新加坡与法兰克福新区域，团队复用同一套 Terraform 模块仅替换区域变量，20 分钟内拉起结构与权限策略完全一致的生产集群。"
    },
    pitfalls: [
      "紧急故障时绕过代码直接在云控制台手工改参数（ClickOps），造成云端实际状态与 State 漂移，下次执行 apply 反而把线上修复覆盖回滚。",
      "把包含敏感凭据的 terraform.tfstate 提交进 Git 或存在个人电脑，未启用远端加密存储与状态锁（State Locking）。"
    ],
    keywords: [
      "IaC",
      "Terraform",
      "声明式基础设施",
      "配置漂移",
      "可审计部署",
      "云资源编排"
    ],
    researchRef: "docs/research/11-git-delivery.md#infrastructure-as-code",
    references: [
      {
        title: "Infrastructure as code",
        url: "https://en.wikipedia.org/wiki/Infrastructure_as_code",
        source: "en.wikipedia.org",
        note: "综述基础设施即代码的定义、声明式与命令式差异及版本化编排优势。"
      },
      {
        title: "What is Terraform | HashiCorp Developer",
        url: "https://developer.hashicorp.com/terraform/intro",
        source: "developer.hashicorp.com",
        note: "HashiCorp 官方文档，详解 Terraform 编写—预览（Plan）—应用（Apply）的核心工作流。"
      }
    ]
  },
  {
    id: "blue-green-deployment",
    code: "11.07",
    categoryId: "git-delivery",
    name: "蓝绿部署",
    englishName: "Blue-Green Deployment",
    tagline: "新老两套环境并存，流量一键切换、出事秒级切回",
    mechanism:
      "蓝绿部署并行准备两套与生产规格完全一致的独立环境：蓝环境（v1）持续承接当前线上流量，绿环境（v2）在离线状态下部署新版本并完成全套健康检查与冒烟验收；确认无误后在网关或负载均衡层一键将流量切向绿环境。原蓝环境短期保持热备，一旦发现严重线上异常即可秒级切回，实现近零停机发布与瞬时回滚。",
    example: {
      good: "部署新版本到绿集群并跑完内部拨测后切换 ALB 目标组流量；数据库先以向后兼容方式新增列（Expand），待蓝集群彻底下线后再清理废弃旧列（Contract）。",
      bad: "切流到绿环境的同时直接执行 ALTER TABLE 删除老版本仍在读取的字段，结果绿环境出 Bug 切回蓝环境时老代码瞬间大面积报错。",
      scenario:
        "支付网关升级 TLS 与路由内核，切流绿集群后 1 分钟发现某老旧商户回调签名不兼容，值班工程师一键切回热备蓝集群，线上故障影响控制在数十秒内。"
    },
    pitfalls: [
      "忽略共享数据库或消息格式的向后兼容性，导致“应用可秒级切回，但数据已被新版破坏”而无法安全回滚。",
      "切流瞬间未配置连接优雅排空（Connection Draining），直接粗暴切断蓝环境正在处理中的长请求或 WebSocket 连接。"
    ],
    keywords: [
      "Blue-Green Deployment",
      "零停机发布",
      "秒级回滚",
      "流量切换",
      "Expand-Contract",
      "高可用发布"
    ],
    researchRef: "docs/research/11-git-delivery.md#blue-green-deployment",
    references: [
      {
        title: "Blue Green Deployment",
        url: "https://martinfowler.com/bliki/BlueGreenDeployment.html",
        source: "martinfowler.com",
        note: "Martin Fowler 经典条目，阐明蓝绿两套环境隔离切换及数据库演进注意事项。"
      },
      {
        title: "Blue/Green Deployments on AWS",
        url: "https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/bluegreen-deployments.html",
        source: "docs.aws.amazon.com",
        note: "AWS 部署架构白皮书，详解路由器切流、热备保留与回滚验证工程实践。"
      }
    ]
  },
  {
    id: "canary-release",
    code: "11.08",
    categoryId: "git-delivery",
    name: "金丝雀灰度",
    englishName: "Canary Release",
    tagline: "先切 1% 真实流量试水，确认零报错再逐步放量",
    mechanism:
      "金丝雀发布将新版本先部署到极少数生产实例，通过网关或服务网格仅导入 1%～5% 的真实流量试运行，并持续将其错误率、P99 延迟、资源水位及业务转化率与同规模旧版基准集群（Baseline）进行自动对照。只有各项指标在观察窗口内全部达标才按阶梯放量至全量，否则自动回滚，将未知缺陷的爆炸半径锁定在极小比例用户内。",
    example: {
      good: "配置 Argo Rollouts 按 1% → 5% → 25% → 100% 分步推进，每步观察 15 分钟并由 Prometheus 自动比对 5xx、P99 与订单成功率，超阈值自动中止回退。",
      bad: "切 1% 流量只盯了 30 秒看服务没崩溃就一口气推到 100%，或者只看 HTTP 200 状态码却没监控“返回空推荐列表”的业务指标退化。",
      scenario:
        "搜索排序引擎上线新版召回逻辑，在 5% 金丝雀阶段系统监测到某类长尾词导致 P99 耗时飙升 60% 且内存缓慢泄漏，自动回滚使 95% 用户完全无感知。"
    },
    pitfalls: [
      "灰度流量基数过小或观察时间过短，样本缺乏统计显著性，尚未覆盖核心边界场景就提前放量。",
      "将金丝雀与全量旧实例直接对比而非同规模基线实例对比，因缓存冷启动或副本负载差异产生误报或漏报。"
    ],
    keywords: [
      "Canary Release",
      "灰度发布",
      "渐进式交付",
      "爆炸半径",
      "自动回滚",
      "基线对照"
    ],
    researchRef: "docs/research/11-git-delivery.md#canary-release",
    references: [
      {
        title: "Canary Release",
        url: "https://martinfowler.com/bliki/CanaryRelease.html",
        source: "martinfowler.com",
        note: "Martin Fowler 介绍金丝雀发布如何借助小比例真实生产流量控制上线风险。"
      },
      {
        title: "Google SRE - Canary Release: Deployment Safety and Efficiency",
        url: "https://sre.google/workbook/canarying-releases/",
        source: "sre.google",
        note: "Google SRE Workbook 实战指南，深入剖析灰度样本代表性、基线对照与自动评估指标。"
      }
    ]
  },
  {
    id: "immutable-infrastructure",
    code: "11.09",
    categoryId: "git-delivery",
    name: "不可变基础设施",
    englishName: "Immutable Infrastructure",
    tagline: "线上异常直接重建新镜像，禁止登机手动改配置",
    mechanism:
      "不可变基础设施将已部署的服务器或容器视为只读成品：任何配置调整、安全补丁或代码修复都不允许 SSH 登录在线机器原地修改，而是回到代码仓库更新镜像定义，重新构建并验证新版本镜像后直接替换销毁旧实例。它彻底消灭了手工运维日积月累造成的“雪花服务器”配置漂移，使扩缩容与故障自愈完全可预测。",
    example: {
      good: "升级 OpenSSL 安全补丁时修改基础镜像版本，由 CI 构建并扫描新镜像，再通过滚动更新替换全部运行中容器，旧容器直接销毁不留残余状态。",
      bad: "线上出现内存泄漏或证书过期，工程师 SSH 登录 6 台机器逐台手动替换文件重启进程，漏改了第 6 台且下次自动扩容拉起的仍是老镜像导致故障复发。",
      scenario:
        "凌晨收到基础依赖高危漏洞通告，团队仅改动一行 Dockerfile 基础版本并触发流水线，25 分钟内全集群无人工登机完成纯净替换与安全审计闭环。"
    },
    pitfalls: [
      "将用户上传文件、任务状态或业务日志直接存在容器本地磁盘而未外置到对象存储或独立数据库，导致实例重建即丢数据。",
      "排障时临时开放 SSH 进容器改配置救火却未回写代码与重建镜像，埋下漂移与复发隐患。"
    ],
    keywords: [
      "Immutable Infrastructure",
      "不可变服务器",
      "雪花服务器",
      "配置漂移",
      "镜像重建",
      "云原生运维"
    ],
    researchRef: "docs/research/11-git-delivery.md#immutable-infrastructure",
    references: [
      {
        title: "Immutable Server",
        url: "https://martinfowler.com/bliki/ImmutableServer.html",
        source: "martinfowler.com",
        note: "Martin Fowler 对比雪花服务器与凤凰服务器，阐述不可变替换如何彻底消除环境漂移。"
      },
      {
        title: "What Is Mutable vs. Immutable Infrastructure? | HashiCorp",
        url: "https://www.hashicorp.com/en/resources/what-is-mutable-vs-immutable-infrastructure",
        source: "hashicorp.com",
        note: "HashiCorp 架构指南，系统比较可变就地修补与不可变镜像重建的可靠性与安全差异。"
      }
    ]
  },
  {
    id: "dependency-lockfiles",
    code: "11.10",
    categoryId: "git-delivery",
    name: "依赖锁文件",
    englishName: "Dependency Lockfiles",
    tagline: "锁死第三方库精确版本号，防止明天构建突然炸掉",
    mechanism:
      "依赖清单文件（如 package.json、pyproject.toml）通常声明兼容范围，而依赖锁文件（如 package-lock.json、pnpm-lock.yaml、Cargo.lock、uv.lock）完整记录整棵直接与间接传递依赖树的精确版本号及 SHA 完整性哈希。将锁文件提交进版本库并在 CI 使用严格冻结安装模式，即可确保今天、下个月与每位协作者装出的依赖树逐字节一致，同时抵御供应链篡改风险。",
    example: {
      good: "将 package-lock.json 纳入 Git 管理，CI 流水线统一执行 npm ci（或 pnpm install --frozen-lockfile），一旦清单与锁文件脱节立刻失败报错。",
      bad: "把锁文件写进 .gitignore 或在 CI 里跑 npm install，周五深夜紧急改一行文案重新发布，却因某个间接依赖当天发了不兼容更新导致线上构建爆炸。",
      scenario:
        "生产环境需要基于两周前的发布 Tag 拉出热修复分支，凭借仓库锁定的精确锁文件与 SHA 校验，构建机 100% 复现了当日验证通过的依赖环境并顺利发布补丁。"
    },
    pitfalls: [
      "遇到锁文件 Git 合并冲突时嫌麻烦直接删掉重装，无意间把数十个底层间接依赖全部升级却未跑完整回归测试。",
      "混淆应用项目与开源基础库策略：最终部署的应用必须提交锁文件保证构建可复现，而对外发布的库则需在测试中验证依赖范围兼容性。"
    ],
    keywords: [
      "Lockfile",
      "package-lock.json",
      "npm ci",
      "可复现构建",
      "完整性校验",
      "供应链安全"
    ],
    researchRef: "docs/research/11-git-delivery.md#dependency-lockfiles",
    references: [
      {
        title: "package-lock.json | npm Docs",
        url: "https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json",
        source: "docs.npmjs.com",
        note: "npm 官方文档详解锁文件如何固定完整依赖树结构与完整性校验哈希。"
      },
      {
        title: "The Twelve-Factor App: II. Dependencies",
        url: "https://12factor.net/dependencies",
        source: "12factor.net",
        note: "十二要素应用依赖原则：显式声明并严格隔离全部外部依赖，拒绝隐式环境假设。"
      }
    ]
  }
];
