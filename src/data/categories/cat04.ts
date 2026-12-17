import type { PrincipleItem } from "../../types/atlas";

export const CAT04_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "composite-index",
    code: "04.01",
    categoryId: "database",
    name: "联合索引",
    englishName: "Composite / Multi-Column Index",
    tagline: "多字段打包建索引，精准覆盖高频组合查询",
    mechanism:
      "当业务查询频繁按多个条件组合过滤并排序时，分别建立多条单列索引不仅维护成本高，优化器往往也只能挑其中一条而对剩余条件做回表过滤。联合索引按 (col1, col2, col3) 的复合字典序组织 B+ 树键值，能一次性将扫描区间精准收敛到极少叶子页并消除额外 Filesort；列序设计遵循“等值列在前、范围或排序列在后”，兼顾过滤区分度与多查询复用率。",
    example: {
      good: "针对高频订单查询 WHERE user_id = ? AND status = ? ORDER BY created_at DESC，建立联合索引 (user_id, status, created_at DESC)，单次索引扫描直接完成过滤与排序。",
      bad: "给 user_id、status、created_at 各自单独建一条单列索引，查询时只能走其一再回表扫几万行并触发磁盘临时排序。",
      scenario: "多租户后台组合筛选、用户订单/账单时间倒序列表、高并发状态机待处理队列查询。"
    },
    pitfalls: [
      "把范围列（如 created_at > ?）排在等值列（如 user_id = ?）之前，导致后列有序性失效无法精准定位。",
      "忽视写放大成本，为每一种低频组合条件都建一条宽联合索引，拖慢 INSERT/UPDATE 吞吐并挤占缓冲池内存。"
    ],
    keywords: [
      "联合索引",
      "复合 B+ 树",
      "等值优先于范围",
      "区分度",
      "消除 Filesort"
    ],
    researchRef: "docs/research/04-database.md#composite-index",
    references: [
      {
        title: "PostgreSQL Documentation: 11.3. Multicolumn Indexes",
        url: "https://www.postgresql.org/docs/current/indexes-multicolumn.html",
        source: "postgresql.org",
        note: "PostgreSQL 官方手册，详述多列 B-Tree 索引的适用场景、列序影响及与单列索引合并的成本对比。"
      },
      {
        title: "The right column order in multi-column indexes",
        url: "https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys",
        source: "use-the-index-luke.com",
        note: "从 B-Tree 底层排序机制剖析联合索引列顺序设计黄金法则。"
      }
    ]
  },
  {
    id: "leftmost-prefix",
    code: "04.02",
    categoryId: "database",
    name: "最左前缀原则",
    englishName: "Leftmost Prefix Rule",
    tagline: "联合索引从左往右生效，跳字段直接失效",
    mechanism:
      "B+ 树联合索引 (A, B, C) 的物理排序规则如同电话簿按“姓 -> 名”排列：全局仅按最左列 A 有序，仅在 A 相等时 B 才有序，在 (A, B) 相等时 C 才有序。因此只有查询条件从最左列连续匹配（如 A、A+B、A+B+C）才能高效二分定位；一旦跳过最左列直接查 B 或 C，或者对索引列做函数计算与左模糊匹配，索引有序性即被破坏并退化为全表/全索引扫描。",
    example: {
      good: "表上有联合索引 (tenant_id, user_id, created_at)，常规查询均携带 tenant_id 前缀；若另存在跨租户按手机号直查场景，则为其单独建索引而非指望复用前缀不匹配的联合索引。",
      bad: "仅建了联合索引 (tenant_id, mobile)，却在客服系统高频执行 WHERE mobile = ?，导致跳过最左列触发 800 万行全表扫描。",
      scenario: "EXPLAIN 执行计划排查、联合索引列顺序评审、多租户 SaaS 数据库慢查询治理。"
    },
    pitfalls: [
      "误以为 WHERE B = 1 AND A = 2 会破坏最左前缀；其实优化器会自动重排 AND 条件顺序，真正关键是“最左列是否出现在条件中”。",
      "在索引列上套函数或触发隐式类型转换（如 YEAR(created_at) = 2026、varchar 列传纯数字），同样会导致最左前缀彻底失效。",
      "忽略范围查询截断效应：在 A = 1 AND B > 10 AND C = 5 中，B 为范围条件，C 无法再用于 B+ 树区间定位。"
    ],
    keywords: [
      "最左前缀",
      "Leftmost Prefix",
      "索引失效",
      "范围截断",
      "EXPLAIN"
    ],
    researchRef: "docs/research/04-database.md#leftmost-prefix",
    references: [
      {
        title: "MySQL 8.4 Reference Manual: 10.3.6 Multiple-Column Indexes",
        url: "https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html",
        source: "dev.mysql.com",
        note: "MySQL 官方文档，权威界定多列索引的最左前缀匹配集合与无法命中的查询形态。"
      },
      {
        title: "The right column order in multi-column indexes",
        url: "https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys",
        source: "use-the-index-luke.com",
        note: "结合电话簿排序直觉，透彻阐明为何跳过最左列会让 B+ 树丧失二分查找能力。"
      }
    ]
  },
  {
    id: "covering-index",
    code: "04.03",
    categoryId: "database",
    name: "覆盖索引",
    englishName: "Covering Index (Index-Only Scan)",
    tagline: "索引里就有全部所需字段，彻底免去回表查",
    mechanism:
      "普通二级索引命中后仅拿到索引列与主键值/行指针，数据库仍需逐行跳回主表堆或聚簇索引读取其他列（即“回表”），带来大量随机页 I/O。覆盖索引让单条索引（含联合列或 PostgreSQL INCLUDE 非键载荷列）完整覆盖查询所需全部字段，执行计划升级为 Index Only Scan / Using index，直接从紧凑有序的索引叶子页返回结果，将查询速度提升数倍乃至一个数量级。",
    example: {
      good: "列表卡片只需 status 与 amount，改写 SELECT status, amount FROM orders WHERE user_id = ? 并建立覆盖索引 (user_id, created_at) INCLUDE (status, amount)，彻底零回表。",
      bad: "所有接口习惯性写 SELECT *，即便命中二级索引仍需逐行回表读取包含大文本在内的整行记录，随机 I/O 打满磁盘。",
      scenario: "高频统计计数、列表摘要页、权限校验查询、延迟关联（Deferred Join）优化深分页。"
    },
    pitfalls: [
      "为了凑覆盖索引把大文本（TEXT/JSONB）或十几列全塞进索引，导致索引体积膨胀、B+ 树层级变深与写入抖动。",
      "在 PostgreSQL 中忘记关注 Autovacuum 对 Visibility Map 的维护，导致高频更新表无法真正跳过堆页检查。"
    ],
    keywords: [
      "覆盖索引",
      "Index-Only Scan",
      "免回表",
      "INCLUDE 列",
      "减少随机 I/O"
    ],
    researchRef: "docs/research/04-database.md#covering-index",
    references: [
      {
        title: "PostgreSQL Documentation: 11.9. Index-Only Scans and Covering Indexes",
        url: "https://www.postgresql.org/docs/current/indexes-index-only-scans.html",
        source: "postgresql.org",
        note: "详解 PostgreSQL 的 Index-Only Scan、INCLUDE 非键列语法与 Visibility Map 协作机制。"
      },
      {
        title: "Covering index: an index containing all queried columns",
        url: "https://use-the-index-luke.com/sql/clustering/index-only-scan-covering-index",
        source: "use-the-index-luke.com",
        note: "阐明为何消除回表随机读是关系型数据库 SQL 调优中投入产出比最高的技巧之一。"
      }
    ]
  },
  {
    id: "prevent-n-plus-one",
    code: "04.04",
    categoryId: "database",
    name: "防 N+1 查询",
    englishName: "Preventing N+1 Queries",
    tagline: "禁止在循环里查库，改用批量 IN 或关联查",
    mechanism:
      "N+1 查询是最隐蔽却最具破坏力的性能反模式：应用先用 1 条 SQL 查出 N 条主列表记录，随后在循环中逐条触发 ORM 懒加载或调用单条查询补全关联数据，最终衍生出 N+1 次数据库网络往返。通过将关联读取收敛为固定 2 次查询（主查 + WHERE id IN (...) 批量预取）或受控 JOIN 预加载，可瞬间消除海量 RTT 累加与连接池耗尽风险。",
    example: {
      good: "查出当前页 50 笔订单后，收集去重后的 user_id 数组执行 1 次 SELECT ... FROM users WHERE id IN (...)，在内存中用 Map 完成组装，总 SQL 数恒为 2 条。",
      bad: "遍历 50 笔订单并在 for 循环内直接访问 order.user.name 触发 ORM 懒加载，单次页面请求暗中发出 51 条 SQL。",
      scenario: "ORM 关联列表接口、GraphQL 嵌套字段解析、批量数据导出与消息推送任务。"
    },
    pitfalls: [
      "开发环境本地库延迟不足 0.5ms 且测试集只有几条数据，掩盖了 N+1 问题，上线后数据一多立即拖垮连接池；应在测试阶段引入 SQL 次数断言监控。",
      "对多个一对多关联子表无脑叠加多重 LEFT JOIN，导致结果集笛卡尔积爆炸；多子表场景优先拆成多条干净的批量 IN 查询。"
    ],
    keywords: [
      "N+1 查询",
      "Eager Loading",
      "WHERE IN 批查",
      "ORM 懒加载陷阱",
      "连接池保护"
    ],
    researchRef: "docs/research/04-database.md#prevent-n-plus-one",
    references: [
      {
        title: "What is the N+1 Query Problem and How to Solve it? — PlanetScale",
        url: "https://planetscale.com/blog/what-is-n-1-query-problem-and-how-to-solve-it",
        source: "planetscale.com",
        note: "通过清晰实例拆解 N+1 性能雪崩成因，并给出批量 IN、JOIN 与线上监控排查方法。"
      },
      {
        title: "Active Record Query Interface — Eager Loading Associations",
        url: "https://guides.rubyonrails.org/active_record_querying.html#eager-loading-associations",
        source: "guides.rubyonrails.org",
        note: "系统对比 preload、includes 与 eager_load 预加载策略在不同关联规模下的 SQL 生成差异。"
      }
    ]
  },
  {
    id: "pessimistic-optimistic-locking",
    code: "04.05",
    categoryId: "database",
    name: "悲观锁与乐观锁",
    englishName: "Pessimistic vs Optimistic Locking",
    tagline: "冲突高直接加行锁，冲突低靠版本号校验",
    mechanism:
      "并发写入同一数据行若缺乏保护会引发静默覆盖（Lost Update）或库存超卖。悲观锁假定冲突必然发生，在短事务内用 SELECT ... FOR UPDATE 独占锁住目标行串行化写操作，适合高争用热点；乐观锁假定冲突罕见，读取不加锁，提交时凭 version 版本号执行原子 CAS 更新（WHERE id = ? AND version = ?），若影响行数为 0 则判定并发冲突并提示或重试，适合读多写少与跨人机交互长流程。",
    example: {
      good: "热点秒杀余额扣减在短事务中按账户 ID 升序加行锁（或原子条件扣减 WHERE stock >= ?）；协同文档与后台表单保存则用 version 乐观锁防止后提交者静默覆盖他人编辑。",
      bad: "在高并发抢购热点商品上盲目用乐观锁无限自旋重试，导致 99% 请求失败重试把数据库 CPU 打满；或在人机编辑表单期间长期持有数据库行锁。",
      scenario: "库存扣减、资金账户并发写（悲观锁/原子更新）；CMS 内容编辑、工单流转、配置中心保存（乐观锁）。"
    },
    pitfalls: [
      "执行 SELECT ... FOR UPDATE 时 WHERE 条件未命中索引，导致锁范围扩大甚至全表扫描加锁，阻塞整个业务表。",
      "多行加悲观锁时未约定固定加锁顺序（如统一按主键升序），高并发下极易触发环路死锁。",
      "乐观锁校验失败后忘记检查 affected_rows === 0，导致冲突被吞掉仍向用户返回保存成功。"
    ],
    keywords: [
      "FOR UPDATE",
      "乐观锁 CAS",
      "版本号校验",
      "防超卖",
      "Lost Update"
    ],
    researchRef: "docs/research/04-database.md#pessimistic-optimistic-locking",
    references: [
      {
        title: "Optimistic concurrency control - Wikipedia",
        url: "https://en.wikipedia.org/wiki/Optimistic_concurrency_control",
        source: "en.wikipedia.org",
        note: "梳理乐观并发控制的读取—校验—写入三阶段理论模型及其适用争用区间。"
      },
      {
        title: "Optimistic Offline Lock",
        url: "https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html",
        source: "martinfowler.com",
        note: "Martin Fowler 经典企业应用架构模式，详解跨系统事务如何借版本号防止并发覆盖。"
      }
    ]
  },
  {
    id: "acid-transactions",
    code: "04.06",
    categoryId: "database",
    name: "事务 ACID",
    englishName: "ACID Transactions",
    tagline: "扣款加库存绑成原子操作，要么全成要么回滚",
    mechanism:
      "事务将一组强关联的数据变更封装为具备原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）与持久性（Durability）的逻辑工作单元。借助预写日志（WAL/Redo）与回滚日志（Undo），数据库确保任一步失败时所有修改完整撤销，并发事务彼此隔离不暴露中间态，且一旦 COMMIT 成功即使断电宕机数据也永久落盘。",
    example: {
      good: "转账业务在单一短事务内完成“扣减 A 余额、增加 B 余额、写入流水账”并立即 COMMIT，待事务提交后再异步触发短信与风控通知。",
      bad: "先扣完 A 余额自动提交，再调外部接口发短信，最后才给 B 入账；一旦中间进程重启，资金凭空蒸发造成严重资损。",
      scenario: "账务划转、下单扣库存写订单、状态机多表同步变更、强一致账本记账。"
    },
    pitfalls: [
      "在数据库事务块内发起外部 HTTP/RPC 请求、发邮件或上传文件，造成长事务长时间占用行锁与数据库连接，诱发级联雪崩。",
      "在应用代码里随意捕获并吞掉异常而未重新抛出，导致声明式事务框架误以为成功而错误提交半成品数据。",
      "不了解当前数据库默认隔离级别（如 Read Committed 与 Repeatable Read 差异），在并发聚合判断时遭遇幻读或写偏斜。"
    ],
    keywords: [
      "ACID",
      "原子性",
      "事务隔离级别",
      "WAL 持久性",
      "短事务原则"
    ],
    researchRef: "docs/research/04-database.md#acid-transactions",
    references: [
      {
        title: "ACID - Wikipedia",
        url: "https://en.wikipedia.org/wiki/ACID",
        source: "en.wikipedia.org",
        note: "准确定义原子性、一致性、隔离性与持久性四大事务语义及其故障保护边界。"
      },
      {
        title: "PostgreSQL Documentation: 3.4. Transactions",
        url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
        source: "postgresql.org",
        note: "以经典银行转账为例演示 BEGIN/COMMIT/ROLLBACK 与 SAVEPOINT 如何守住数据守恒。"
      }
    ]
  },
  {
    id: "soft-delete",
    code: "04.07",
    categoryId: "database",
    name: "逻辑软删除",
    englishName: "Soft Delete",
    tagline: "用删除时间戳代替物理删行，留足后悔药",
    mechanism:
      "逻辑软删除通过在表中维护可空的 deleted_at 时间戳列，将破坏性的 DELETE 转化为 UPDATE SET deleted_at = NOW()，使误删操作可逆并保留审计追踪与历史外键完整。实践时需权衡软删除带来的查询渗透与唯一索引冲突：结合部分唯一索引（WHERE deleted_at IS NULL）允许已删唯一键重新注册，并对海量表或合规“被遗忘权”数据配合独立归档表与定时物理清理。",
    example: {
      good: "项目与用户表使用 deleted_at 实现 30 天回收站恢复，配合部分唯一索引 UNIQUE(email) WHERE deleted_at IS NULL，超期数据迁移至冷归档表后物理清理。",
      bad: "核心账单与合同表直接执行物理 DELETE 导致误删后无处可找；或盲目给所有日志表加布尔 is_deleted 却忘了唯一键冲突与报表过滤。",
      scenario: "SaaS 协作文档/项目回收站、需要审计留痕的业务实体、存在历史订单引用的商品/客户主数据。"
    },
    pitfalls: [
      "所有原生 SQL、统计视图与导出脚本都可能漏写 AND deleted_at IS NULL，导致已删数据静默污染营收或指标报表。",
      "使用普通唯一索引 (email, is_deleted) 会导致用户二次注销同一邮箱时触发唯一键冲突。",
      "忽视 GDPR 等隐私合规的真实删除要求，或放任已删记录长期堆积拖慢全表索引扫描与表膨胀。"
    ],
    keywords: [
      "Soft Delete",
      "deleted_at",
      "部分唯一索引",
      "归档表",
      "数据可恢复"
    ],
    researchRef: "docs/research/04-database.md#soft-delete",
    references: [
      {
        title: "Deletion (computing) - Wikipedia",
        url: "https://en.wikipedia.org/wiki/Deletion_(computing)",
        source: "en.wikipedia.org",
        note: "概述逻辑删除与物理回收机制在数据可恢复性、空间复用与审计合规中的基础差异。"
      },
      {
        title: "Soft Deletion Probably Isn't Worth It — brandur.org",
        url: "https://brandur.org/soft-deletion",
        source: "brandur.org",
        note: "深刻剖析 deleted_at 软删除的工程隐患，并给出“独立 deleted_records 归档表 + 物理删除”的进阶方案。"
      }
    ]
  },
  {
    id: "normalization-denormalization",
    code: "04.08",
    categoryId: "database",
    name: "范式与反范式",
    englishName: "Normalization & Denormalization",
    tagline: "写多防冗余，读多适度冗余省掉多表关联",
    mechanism:
      "关系型建模应遵循“先范式化、再按瓶颈反范式”的渐进策略：首先通过 3NF 消除数据冗余与传递依赖，确保核心实体只有单一写入事实源，根除更新异常；随后在压测确认存在高并发多表 JOIN 或重型聚合瓶颈的热点读路径上，有控制地引入冗余字段、计数缓存或业务快照，以可管理的写入同步代价换取数量级的读取性能提升。",
    example: {
      good: "商品与用户主表严格按 3NF 维护单一事实源；订单明细表反范式冗余下单瞬间的 product_title 与 unit_price 快照，既保历史账目不变又让订单列表零 JOIN 返回。",
      bad: "缺乏性能依据就将用户、组织、权限全揉进一张大宽表，结果用户改一次昵称要扫表同步更新七张业务表，线上数据四处失真。",
      scenario: "电商订单历史快照、内容社区文章点赞/评论计数字段、高并发读列表视图优化。"
    },
    pitfalls: [
      "未经过查询分析就过早反范式，换来沉重的双写一致性维护成本与难以排查的脏数据。",
      "引入冗余计数或冗余名称后未建立异步对账修复任务，偶发异常或并发漏更新导致长期数据漂移。"
    ],
    keywords: [
      "第三范式 3NF",
      "反范式冗余",
      "历史快照",
      "读写权衡",
      "减少 JOIN"
    ],
    researchRef: "docs/research/04-database.md#normalization-denormalization",
    references: [
      {
        title: "Database normalization - Wikipedia",
        url: "https://en.wikipedia.org/wiki/Database_normalization",
        source: "en.wikipedia.org",
        note: "系统阐释 1NF/2NF/3NF/BCNF 如何消除插入、更新与删除异常，守住关系数据一致性。"
      },
      {
        title: "Denormalization - Wikipedia",
        url: "https://en.wikipedia.org/wiki/Denormalization",
        source: "en.wikipedia.org",
        note: "解析在范式化基础上通过受控冗余、预聚合与宽表快照优化高频读负载的工程权衡。"
      }
    ]
  },
  {
    id: "read-write-splitting",
    code: "04.09",
    categoryId: "database",
    name: "读写分离",
    englishName: "Read/Write Splitting & Read Replicas",
    tagline: "主库专心扛写入，从库分担海量查询压力",
    mechanism:
      "在读远大于写的在线业务中，单台主库很容易被列表查询、搜索与运营报表拖垮而波及核心交易写入。读写分离架构让主库（Primary）专注承接全部写事务与强一致读取，同时通过 Binlog/WAL 异步复制将数据同步至多台只读副本（Read Replicas）线性扩展读吞吐；应用层结合延迟感知路由策略，妥善处理“写后立刻读”场景下的短暂主从复制延迟。",
    example: {
      good: "核心下单、支付回调及支付后即时详情查询强制路由主库，商品浏览、历史账单与运营报表全量分流至 3 台只读从库，主库 CPU 稳定在 30% 以下。",
      bad: "代理层无差别把所有 SELECT 甩给从库，用户刚提交完订单跳转详情页就因 300ms 复制延迟看到“订单不存在”。",
      scenario: "高读写比内容平台、电商交易与运营报表隔离、云数据库水平扩展读吞吐。"
    },
    pitfalls: [
      "忽略异步复制延迟（Replication Lag），未对“写后即读”链路采用强制走主库、短窗粘滞或位点（LSN/GTID）等待机制。",
      "在主库执行超大批量更新或无索引 DDL 导致 Binlog/WAL 暴涨，诱发从库复制延迟飙升至分钟级，全站读到陈旧数据。"
    ],
    keywords: [
      "读写分离",
      "Read Replicas",
      "主从复制延迟",
      "Read-Your-Writes",
      "CQRS"
    ],
    researchRef: "docs/research/04-database.md#read-write-splitting",
    references: [
      {
        title: "Amazon RDS Read Replicas | AWS",
        url: "https://aws.amazon.com/rds/features/read-replicas/",
        source: "aws.amazon.com",
        note: "详解云数据库只读副本的异步复制架构、读流量扩展能力及分析型查询隔离实践。"
      },
      {
        title: "CQRS",
        url: "https://martinfowler.com/bliki/CQRS.html",
        source: "martinfowler.com",
        note: "Martin Fowler 从架构高度解析命令与查询模型分离的价值边界及由此引入的一致性复杂度。"
      }
    ]
  },
  {
    id: "versioned-migrations",
    code: "04.10",
    categoryId: "database",
    name: "版本化迁移脚本",
    englishName: "Versioned Database Migrations",
    tagline: "表结构变更全靠脚本管理，禁手动改线上",
    mechanism:
      "将数据库 Schema 视同源代码一等公民：每次建表、加列或建索引都编写为递增编号的不可变迁移脚本（如 V001 -> V002 -> V003）纳入 Git 评审，由迁移工具借助库内 schema_migrations 历史表与校验和按序自动执行，确保开发、测试、预发、生产环境严格一致。生产变更遵循前向兼容的 Expand-Contract 分步发布与无锁建索引（Online DDL / CONCURRENTLY），彻底告别手工改库事故。",
    example: {
      good: "所有 DDL 以编号脚本提交 PR 并经 CI 临时库校验；上线时先执行向后兼容的加列与并发建索引脚本，再滚动升级应用，全链路可审计可复现。",
      bad: "研发直接连生产数据库手动敲 ALTER TABLE 改列，既忘同步测试库又在大表上锁表五分钟导致全站超时雪崩。",
      scenario: "团队多人并行迭代 Schema、CI/CD 自动化交付流水线、多套环境/多客户私有化部署。"
    },
    pitfalls: [
      "直接回头篡改已经在线上跑过的历史迁移文件，导致校验和报错及新旧环境表结构悄悄分叉。",
      "在同一次发版中同时删除旧列与上线新代码，一旦应用需要紧急回滚，老版本代码会因找不到旧列而彻底无法启动。",
      "在千万级大表上直接执行阻塞式 ADD COLUMN ... NOT NULL 或普通 CREATE INDEX，引发严重锁表事故。"
    ],
    keywords: [
      "Schema Migration",
      "Evolutionary DB",
      "不可变脚本",
      "Online DDL",
      "零停机变更"
    ],
    researchRef: "docs/research/04-database.md#versioned-migrations",
    references: [
      {
        title: "Evolutionary Database Design",
        url: "https://martinfowler.com/articles/evodb.html",
        source: "martinfowler.com",
        note: "Martin Fowler 经典文章，奠定数据库持续集成、增量迁移脚本与零停机演进重构的工程体系。"
      },
      {
        title: "Database Migrations: What are the Types of DB Migrations?",
        url: "https://www.prisma.io/dataguide/types/relational/what-are-database-migrations",
        source: "prisma.io",
        note: "系统对比增量式与声明式数据库迁移机制，讲解版本历史追踪与跨环境可重复部署实践。"
      }
    ]
  }
] as const;
