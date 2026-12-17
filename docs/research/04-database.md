# 04 · 数据库设计与查询优化（Database & Querying）研究档案

> 本档案收录 DevAtlas 第 04 大类共 10 项原则（`04.01`–`04.10`）的权威文献链接、核心要点摘录、典型工程实践与常见误区，对应数据文件 [`src/data/categories/cat04.ts`](../../src/data/categories/cat04.ts) 与动态图谱 [`src/components/illustrations/cat04.tsx`](../../src/components/illustrations/cat04.tsx)。

---

<a id="composite-index"></a>
## 04.01 联合索引（Composite / Multi-Column Index）

- **一句话核心**：多字段打包建索引，精准覆盖高频组合查询。
- **权威参考资料**：
  1. [PostgreSQL Documentation: 11.3. Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)（`postgresql.org`）— 详述多列 B-Tree 索引的适用条件、列顺序对等值与范围过滤的影响，以及与多单列索引合并的代价对比。
  2. [The right column order in multi-column indexes](https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys)（`use-the-index-luke.com`）— 从 B-Tree 物理排序结构出发，剖析如何按查询频率、等值优先于范围的法则编排联合索引列序。
- **核心要点摘录**：
  - 当业务高频出现多条件组合查询（如 `WHERE tenant_id = ? AND status = ? ORDER BY created_at DESC`）时，单列索引往往只能挑其一或付出昂贵的 Bitmap Index Merge 代价。
  - 联合索引按 `(col1, col2, col3)` 字典序在 B+ 树中排序，能一次性同时完成过滤与排序，将扫描行数从数十万压缩至几十行。
  - 列顺序设计口诀：**等值条件列（`=`、`IN`）放前，排序或范围列（`>`、`<`、`BETWEEN`）放后**；在等值列之间综合考虑查询复用率与区分度（Selectivity）。
- **工程落地案例**：
  - 订单中心高频查询某用户近 30 天已支付订单：建立 `idx_orders_user_status_created (user_id, status, created_at DESC)` 后，单条联合索引同时服务“按用户查全部”、“按用户+状态查”、“按用户+状态按时间倒序分页”三类查询，P99 从 420ms 降至 4ms。
- **常见误区**：
  - 给表中几乎每个字段各自建一个单列索引，既拖慢写入与放大存储，优化器多数时候也只会选中其中一条，剩余条件被迫回表过滤。
  - 把范围查询列（如 `created_at`）错误放在等值列（如 `user_id`）前面，导致后列无法利用有序性剪枝。

---

<a id="leftmost-prefix"></a>
## 04.02 最左前缀原则（Leftmost Prefix Rule）

- **一句话核心**：联合索引从左往右生效，跳字段直接失效。
- **权威参考资料**：
  1. [MySQL 8.4 Reference Manual: 10.3.6 Multiple-Column Indexes](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html)（`dev.mysql.com`）— MySQL 官方明确指出，多列索引 `(col1, col2, col3)` 仅可直接加速 `(col1)`、`(col1, col2)` 及 `(col1, col2, col3)` 组合查找。
  2. [The right column order in multi-column indexes](https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys)（`use-the-index-luke.com`）— 借助电话簿按“姓氏 -> 名字”排序的类比，直观解释为何跳过最左列会丧失 B+ 树二分定位能力。
- **核心要点摘录**：
  - B+ 树联合索引 `(A, B, C)` 先严格按 `A` 排序，只有在 `A` 相等的区间内 `B` 才有序，只有在 `(A, B)` 相等时 `C` 才有序。
  - 命中规则：`WHERE A = ?`、`WHERE A = ? AND B = ?`、`WHERE A = ? AND B > ?` 均可高效走索引；若条件跳过 `A` 只查 `B = ?`，则无法二分定位，通常退化为全表扫描或全索引扫描。
  - 范围截断特性：遇到范围条件（如 `A = ? AND B > 10 AND C = ?`）时，`B` 之后的 `C` 不再全局有序，无法参与索引定位（但可借助 Index Condition Pushdown 减少回表）。
- **工程落地案例**：
  - 排查慢查询发现 `WHERE mobile = ?` 耗时 3 秒，检查表上仅有联合索引 `(tenant_id, mobile)`；由于后台客服按手机号跨租户查询跳过了 `tenant_id`，导致全表扫描。补充独立索引 `(mobile)` 或调整高频前缀后，扫描行数由 800 万降至 1 行。
- **常见误区**：
  - 误以为 `WHERE B = ? AND A = ?` 会破坏最左前缀；实际上 SQL 优化器会自动重排 `AND` 谓词顺序，真正决定命中与否的是“最左列是否出现在条件中”，而非书写先后。
  - 对索引列做函数运算或隐式类型转换（如 `DATE(created_at) = '2026-01-01'` 或字符串列传数字），同样会破坏最左前缀有序性导致索引失效。

---

<a id="covering-index"></a>
## 04.03 覆盖索引（Covering Index / Index-Only Scan）

- **一句话核心**：索引里就有全部所需字段，彻底免去回表查。
- **权威参考资料**：
  1. [PostgreSQL Documentation: 11.9. Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)（`postgresql.org`）— 详解 PostgreSQL 如何利用 `INCLUDE` 非键列与 Visibility Map 实现彻底跳过 Table Heap 的纯索引扫描。
  2. [Covering index: an index containing all queried columns](https://use-the-index-luke.com/sql/clustering/index-only-scan-covering-index)（`use-the-index-luke.com`）— 解释为何消除随机回表 I/O 是 SQL 调优中收益最显著的手段之一。
- **核心要点摘录**：
  - 普通二级索引命中后，叶子节点仅存索引列与主键值/行指针（TID），数据库还必须逐行跳转回主表堆/聚簇索引读取其余列（即“回表”），产生大量随机磁盘或缓存页 I/O。
  - 当索引本身已包含该 SQL 在 `SELECT`、`WHERE`、`ORDER BY` 中引用的全部字段时，执行计划升级为 `Index Only Scan` / `Using index`，完全免去回表。
  - PostgreSQL 支持 `CREATE INDEX ... ON t (user_id, created_at) INCLUDE (status, amount)`，将仅需返回的载荷列存入叶子节点而不增加内部节点分裂成本。
- **工程落地案例**：
  - 仪表盘统计卡片执行 `SELECT status, amount FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20`：把原先 `SELECT *` 改为精准列并建覆盖索引后，随机页读取减少 90%，高并发下缓冲池命中率显著提升。
- **常见误区**：
  - 查询语句随手写 `SELECT *`，即使索引设计再好也必然触发回表，白白丧失覆盖索引优化机会。
  - 为追求覆盖把大文本字段（`TEXT`/`JSONB`）全塞进索引，导致索引体积剧增、B+ 树扇出降低、写入性能雪崩。

---

<a id="prevent-n-plus-one"></a>
## 04.04 防 N+1 查询（Preventing N+1 Queries）

- **一句话核心**：禁止在循环里查库，改用批量 IN 或关联查。
- **权威参考资料**：
  1. [What is the N+1 Query Problem and How to Solve it? — PlanetScale](https://planetscale.com/blog/what-is-n-1-query-problem-and-how-to-solve-it)（`planetscale.com`）— 结合真实案例演示 ORM 懒加载如何悄无声息把 1 次列表请求放大成上百次 SQL 往返，并给出 `JOIN`、批量 `IN` 与检测工具方案。
  2. [Active Record Query Interface — Eager Loading Associations](https://guides.rubyonrails.org/active_record_querying.html#eager-loading-associations)（`guides.rubyonrails.org`）— 系统对比预加载（`preload` / `includes` / `eager_load`）如何将 N+1 次数据库查询收敛为固定的 1–2 次查询。
- **核心要点摘录**：
  - 典型形态：先执行 1 条 SQL 查出 N 条主记录（如 50 篇帖子），随后在 `for` 循环中逐条访问关联属性或调用 `findById`，额外触发 N 条 SQL（如 50 次查作者），总计 N+1 次网络往返。
  - 单条主键查询看似只有 1–2ms，但在列表放大到 200 条且叠加跨机房 RTT 时，总耗时飙升至数百毫秒并迅速打满数据库连接池。
  - 根治手段：使用 `WHERE id IN (...)` 两段式批量预取（推荐，避免大宽表笛卡尔积膨胀）、必要时使用 `LEFT JOIN`，或在 GraphQL/BFF 层引入 DataLoader 自动合批。
- **工程落地案例**：
  - 后台订单导出与列表接口：取消 ORM 关联字段默认懒加载，在服务层收集当前页 `customer_id` 集合执行 1 次 `WHERE id IN (...)` 并在内存按 Map 组装，单次请求 SQL 数从 101 条降至 2 条，响应时间从 680ms 降至 28ms。
- **常见误区**：
  - 开发环境本地数据库延迟极低、测试表只有 5 条数据，掩盖了 N+1 隐患，上线后流量放大直接拖垮主库。
  - 一味用多重 `LEFT JOIN` 同时关联多个一对多子表，导致结果集行数呈乘积爆炸，反而不如拆成 2–3 条干净的 `IN` 批量查询高效。

---

<a id="pessimistic-optimistic-locking"></a>
## 04.05 悲观锁与乐观锁（Pessimistic vs Optimistic Locking）

- **一句话核心**：冲突高直接加行锁，冲突低靠版本号校验。
- **权威参考资料**：
  1. [Optimistic concurrency control - Wikipedia](https://en.wikipedia.org/wiki/Optimistic_concurrency_control)（`en.wikipedia.org`）— 阐明乐观并发控制“读取 -> 校验 -> 提交”无锁三阶段模型及其在低争用场景下的高吞吐优势。
  2. [Optimistic Offline Lock](https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html)（`martinfowler.com`）— Martin Fowler 详解跨请求业务事务如何借助版本号（`version`）防止静默覆盖（Lost Update），并在冲突时安全重试或提示用户。
- **核心要点摘录**：
  - **悲观锁**：假设并发必冲突，事务中通过 `SELECT ... FOR UPDATE` 直接锁定目标行，强制并发写串行排队，杜绝超卖与脏写，但会延长锁持有时间并带来死锁与连接池阻塞风险。
  - **乐观锁**：假设冲突较少，不在读取期持锁，更新时执行原子 CAS 条件写 `UPDATE items SET stock = stock - 1, version = version + 1 WHERE id = ? AND version = ?`，若影响行数为 0 则判定冲突并按策略重试或报错。
  - 选型分界线：热点秒杀库存、账户资金扣减等**高竞争写场景**优先悲观锁（或原子条件扣减 `WHERE stock >= ?`）；文档编辑、配置修改、工单审批等**读多写少、跨人机交互长事务**优先乐观锁。
- **工程落地案例**：
  - 协作文档保存使用乐观锁（校验 `version` 不一致则提示冲突合并）；核心钱包余额扣减在短事务内采用 `SELECT ... FOR UPDATE` 并严格按账户 ID 升序加锁，兼顾零超扣与零死锁。
- **常见误区**：
  - 使用 `SELECT ... FOR UPDATE` 时 `WHERE` 条件未命中索引，导致 MySQL InnoDB 锁升级为全表间隙锁/表锁，阻塞无关业务。
  - 乐观锁冲突后在热点商品上无限次自旋重试，反而把数据库 CPU 打满，引发雪崩；高竞争热点必须改用悲观锁或队列削峰。

---

<a id="acid-transactions"></a>
## 04.06 事务 ACID（ACID Transactions）

- **一句话核心**：扣款加库存绑成原子操作，要么全成要么回滚。
- **权威参考资料**：
  1. [ACID - Wikipedia](https://en.wikipedia.org/wiki/ACID)（`en.wikipedia.org`）— 精确定义原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）与持久性（Durability）四大核心语义。
  2. [PostgreSQL Documentation: 3.4. Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)（`postgresql.org`）— 通过银行账户转账经典示例，演示 `BEGIN` / `COMMIT` / `ROLLBACK` 与 `SAVEPOINT` 如何防止中间状态泄露与部分失败。
- **核心要点摘录**：
  - **Atomicity**：事务内所有写操作视作不可分割的整体，任一步报错即借 Undo Log 完整回滚，不存在“钱扣了但券没发”的半成品状态。
  - **Consistency & Isolation**：结合主键/唯一/检查约束与隔离级别（`Read Committed`、`Repeatable Read`、`Serializable`），防止并发事务彼此读到脏数据或破坏账目守恒。
  - **Durability**：事务一旦返回 `COMMIT` 成功，变更已写入预写日志（WAL / Redo Log）并刷盘，即使数据库断电重启也能完整恢复。
- **工程落地案例**：
  - 账户转账与流水记账：将“扣减转出账户余额、增加转入账户余额、写入双边流水”包裹在同一个短事务中，确保任一约束失败全部回滚，资金总额始终守恒。
- **常见误区**：
  - 在数据库事务内部穿插外部 HTTP/RPC 调用、发邮件或上传对象存储，造成长事务长期霸占行锁与数据库连接，极易拖垮整个服务。
  - 误以为用了默认事务就能防住所有并发问题，却未理解 `Read Committed` 下的不可重复读与并发写偏斜（Write Skew）。

---

<a id="soft-delete"></a>
## 04.07 逻辑软删除（Soft Delete）

- **一句话核心**：用删除时间戳代替物理删行，留足后悔药。
- **权威参考资料**：
  1. [Deletion (computing) - Wikipedia](https://en.wikipedia.org/wiki/Deletion_(computing))（`en.wikipedia.org`）— 概述计算系统中逻辑删除与物理回收的区别、数据可恢复性及审计合规意义。
  2. [Soft Deletion Probably Isn't Worth It — brandur.org](https://brandur.org/soft-deletion)（`brandur.org`）— 深度反思 `deleted_at` 软删除带来的唯一索引冲突、查询漏条件、外键失效与表膨胀等工程代价，并提出“独立归档表（`deleted_records`）+ 物理删除”的替代实践。
- **核心要点摘录**：
  - 常规软删除通过追加 `deleted_at TIMESTAMP NULL` 列将 `DELETE` 转为 `UPDATE ... SET deleted_at = NOW()`，避免误删不可逆，同时保留审计与外键引用历史。
  - `deleted_at` 相比布尔值 `is_deleted` 更优：不仅记录了删除时刻，还能与 PostgreSQL 部分唯一索引 `UNIQUE (email) WHERE deleted_at IS NULL` 配合，允许已删邮箱被重新注册。
  - 权衡边界：全表盲目软删除会迫使每条查询、视图和聚合都背负 `deleted_at IS NULL` 负担；对合规强要求“被遗忘权（GDPR）”或体量巨大的表，应配合定期归档表迁移与物理清理策略。
- **工程落地案例**：
  - SaaS 项目与合同表采用 `deleted_at` 配合“30 天回收站”恢复功能，对唯一键使用部分索引约束未删记录；超过保留期的历史数据由定时任务转存冷归档库后物理释放。
- **常见误区**：
  - 用普通联合唯一索引 `(email, is_deleted)` 却发现用户第二次删除同一邮箱时触发唯一键冲突。
  - 报表统计或手写原生 SQL 忘记加 `AND deleted_at IS NULL`，导致已删除脏数据混入营收大盘。

---

<a id="normalization-denormalization"></a>
## 04.08 范式与反范式（Normalization & Denormalization）

- **一句话核心**：写多防冗余，读多适度冗余省掉多表关联。
- **权威参考资料**：
  1. [Database normalization - Wikipedia](https://en.wikipedia.org/wiki/Database_normalization)（`en.wikipedia.org`）— 系统梳理 1NF、2NF、3NF 与 BCNF 如何通过消除传递依赖与数据冗余，彻底杜绝插入、更新与删除异常。
  2. [Denormalization - Wikipedia](https://en.wikipedia.org/wiki/Denormalization)（`en.wikipedia.org`）— 说明在已完成规范化建模的前提下，如何有针对性地引入冗余字段、预计算汇总或快照来换取高并发读性能。
- **核心要点摘录**：
  - **先范式化（通常至 3NF）**：确保核心业务事实只有单一权威存储点，写操作无需同步多张表，极大降低数据不一致风险。
  - **再按瓶颈反范式化**：当热点读路径反复需要 5–6 表 `JOIN` 或重型 `COUNT`/`SUM` 聚合时，再有意识地引入受控冗余（如冗余 `author_name`、维护 `comment_count` 计数列、物化视图）。
  - **天然适合冗余的业务快照**：订单商品表保存下单瞬间的 `product_title` 与 `unit_price` 并非违规，而是业务领域要求——商品日后改价绝不能改变历史订单金额。
- **工程落地案例**：
  - 电商订单系统：用户/商品主数据严格按 3NF 分表维护；订单明细表反范式冗余下单时的商品名、SKU 规格与成交单价，既保留历史凭证，又让订单列表查询零 `JOIN` 毫秒返回。
- **常见误区**：
  - 缺乏压测数据就过早反范式，把本应拆表的实体揉成几十列大宽表，结果一处修改要同步更新七八张表，线上数据迅速失真。
  - 引入冗余计数字段后未建立异步对账或补偿任务，偶发异常后计数永久漂移。

---

<a id="read-write-splitting"></a>
## 04.09 读写分离（Read/Write Splitting & Read Replicas）

- **一句话核心**：主库专心扛写入，从库分担海量查询压力。
- **权威参考资料**：
  1. [Amazon RDS Read Replicas | AWS](https://aws.amazon.com/rds/features/read-replicas/)（`aws.amazon.com`）— 详述云原生关系型数据库只读副本如何通过异步复制分摊高吞吐读流量与报表分析负载，并说明复制延迟注意事项。
  2. [CQRS](https://martinfowler.com/bliki/CQRS.html)（`martinfowler.com`）— Martin Fowler 解析命令查询职责分离（CQRS）思想：从架构层将写入模型与读取模型解耦扩展，并警示其适用边界与一致性复杂度。
- **核心要点摘录**：
  - 典型互联网应用读写比常达 10:1 甚至 50:1；通过主库（Primary）承接全部写事务、多个只读副本（Read Replicas）承接查询与报表，可线性水平扩展读吞吐。
  - 主从复制通常为异步（基于 Binlog / WAL 流复制），因此天然存在毫秒至秒级复制延迟（Replication Lag）。
  - 应对“写后立刻读（Read-Your-Own-Writes）”的关键策略：事务内查询强制走主库、用户刚写完的短时间窗口路由回主库，或基于复制位点（LSN/GTID）等待从库追平后再读。
- **工程落地案例**：
  - 交易系统将“下单、支付及支付结果页查询”固定路由至主库，而把商品浏览、历史账单、运营 BI 看板流量全部分发到 3 台只读副本，主库 CPU 峰值从 85% 降至 28%。
- **常见误区**：
  - 对所有 `SELECT` 一刀切路由到从库，导致用户刚创建完订单刷新页面却提示“订单不存在”。
  - 只顾着给主库减负而忽视单条大事务写爆主库日志，引发从库复制延迟飙升至分钟级，导致读副本返回陈旧脏视图。

---

<a id="versioned-migrations"></a>
## 04.10 版本化迁移脚本（Versioned Database Migrations）

- **一句话核心**：表结构变更全靠脚本管理，禁手动改线上。
- **权威参考资料**：
  1. [Evolutionary Database Design](https://martinfowler.com/articles/evodb.html)（`martinfowler.com`）— Martin Fowler 与 Pramod Sadalage 的经典长文，系统阐述数据库持续集成、增量式可版本化演进脚本及零停机迁移实践。
  2. [Database Migrations: What are the Types of DB Migrations?](https://www.prisma.io/dataguide/types/relational/what-are-database-migrations)（`prisma.io`）— 清晰对比声明式与增量式数据库迁移机制，讲解迁移历史表、校验和与跨环境可重复部署原则。
- **核心要点摘录**：
  - 把每一次 DDL 变更（建表、加列、建索引）写成带递增版本号的不可变迁移文件（如 `V001__init.sql`、`V002__add_idx.sql`）并随业务代码一起进入 Git Code Review。
  - 迁移工具（Flyway、Liquibase、Prisma Migrate、Alembic 等）在库内维护 `schema_migrations` 历史表与脚本校验和，保证开发、测试、预发、生产四套环境执行完全一致。
  - 生产零停机守则：采用前向兼容的 Expand-Contract 分步迁移，大表加索引使用 `CREATE INDEX CONCURRENTLY`（PG）或 Online DDL（MySQL），严禁上线时锁表阻塞业务。
- **工程落地案例**：
  - 团队把迁移脚本纳入 CI/CD 流水线：PR 合并前在临时容器库自动验证正演脚本与索引语法；发版时由发布任务先执行兼容 DDL 再滚动升级应用，彻底消灭“测试库有字段、生产库忘了加”的经典事故。
- **常见误区**：
  - 直接修改已经在线上执行过的历史迁移脚本，破坏校验和并导致新旧环境表结构分叉。
  - 在单个发版窗口里同时“删旧列 + 上新代码”，一旦应用需要回滚，老版本代码会因找不到旧列而彻底崩溃。
