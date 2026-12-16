# ADR-0028：宿主 0.3.x 线适配——准入双声明同值链与依赖面升线

- 状态：accepted（2026-12-17，Session 42）
- 关联：supersedes 无（扩展 ADR-0027 的域；ADR-0021 双径、ADR-0026 发布链不动）
- 背景：宿主桌面端 2026-12-14 自动升级 0.2.2-rc.5 → 0.3.0-rc.1，v0.2.3 激活断裂（B1 沙箱定谳：自带 `@deepseek-ai/dsh-typert-protocol@0.1.7-rc.2` 副本在 `TypertRemoteService` 构造链裸访问 `ctx.root`，触发 cordis 4.2 的 inject 守卫 `cannot get property "root" without inject`，整条目不激活=插件页「异常」）。

## 决策

1. **准入双声明同值链**：`engines.dsh` 与六个 dsh peer 的 range **逐字同值**（同一条 OR 链）。0.3 线追加形态：`... || 0.3.0-rc.1 || 0.3.0-rc.3 || >=0.3.0 <0.4.0`。
   - **为什么不简化**：曾试 `engines.dsh: ">=0.1.5-rc.1 <0.4.0"` 连续区间，契约测试当场抓出其放行 peer 链刻意留洞的 0.1.8 未声明区——`engines.dsh` 是宿主准入**独裁面**（有则忽略全部 peers），简化区间 = 单方面扩域。教训：双声明不是「同覆盖面」而是「同表达式」。
   - **rc 钉口径延续 ADR-0027**：`0.3.0-rc.1` 钉 = B1/D1 已装宿主沙箱演练记录；`0.3.0-rc.3` 钉 = D2 目标线 CLI 通道（npm exec）沙箱演练记录；rc.2 不钉（被 rc.3 覆盖且准入区间本放行）。
2. **typert-protocol 升钉 0.3.0-rc.1**（dependencies + devDep 同笔）：延续 S29「运行时 dep 钉版」决策（防 strict-codec/装饰器 marker 双实例），断裂修复机制 = 新副本已用 `ctx[Context.root]` 合法访问形；`Remote(fn, context)` 调用形 0.3 面类型兼容（typecheck 双面 0 错实证）。
3. **ui-primitives 消费切 `/client` 子路径**（官方 0.3.0 消费者同款）：包根成为动态插件行的空 Host entry；浏览器侧 `stripClientSuffix` 归一（modules/manifest.ts:284），manifest `dsh.client.external` 保持**裸包名**（`exactPackageSpecifier` 拒绝子路径），tsdown client 的 external 匹配 `/client`（否则 rolldown 对 ModuleLoader 信封静态解析导出报 MISSING_EXPORT）。
4. **React 19 只对齐类型面**（devDeps `^19.3.1`/`@types ~19.3`）：client bundle 一直 external react、源码零 React-18-only API（grep 实证）；运行面 React 由宿主平台模块供给不变。
5. **测试面适配**（不改产品行为）：vitest `resolve.alias` 把 `/client` 指到包**发布面** `./src/*` 出口（`lib/client.js` 是浏览器信封，Node 直连崩）；React 19 并发调度下 fake-timer 用例的 click/推进包 `act`；`JSX` 命名空间迁 `import type { JSX } from 'react'`。
6. **测试日志卫生**：`tests/setup-dsh-home.ts` 把套件 `DSH_HOME` 钉到临时目录——`chain-log` 按 `$DSH_HOME ?? ~/.dsh` 解析，此前每轮本地测试把夹具行写进真实 `~/.dsh/logs/dsh-websearch.log`（S42 泄漏兜底腿捕获，mtime 同秒实证）。

## 后果

- 0.1.5-rc.1 至 0.3.x（含 rc.1/rc.3 钉与 0.3.x 稳定窗）准入；0.1.8 与 0.4.x 出域。
- 版本号：跨线断代适配初拟 v0.3.0（host-upgrade §8「通常 minor」），**用户改判 2026-12-17 → v0.2.4（patch）**：断代项属机械兼容迁移（子路径/依赖/声明），非功能扩展；0.3.0 与宿主 0.3.x 数值撞车易误读为版本同步，且与本仓归档内部 0.3.0、S37 撤销稿 v0.3.0 重号（三重撞车）。
- rc.2 显式不钉（记录在案）；官方发 0.4 线时按 host-upgrade 流程另行适配。
- 债务：G5（CI test 先于 build）挂账下一治理批；Discussions#14267 仍待上游答复。
