# 接管审核报告（takeover-review 模板⑥ · Session 42 · 适配型接管）

> 审核对象：`@maricgeer/dsh-websearch` v0.2.3 @ master `bc2f2ae`。目标线：DSH 0.3.x（宿主 0.3.0-rc.1 已装，npm 线 0.3.0-rc.3）。
> 日期：2026-12-17。上游证据链：`project-profile.md`（第 0 步事实）+ `../upgrade/2026-12-17-breakage.md`（断代面独立节）。
> 契约核对口径：**目标线口径（0.3.0-rc.1）**——已按跨线态要求以 `--host 0.3.0-rc.1` 初筛 + 官方 upgrade-guide 条目对仓。

## 阶段 1 · 现状盘点结论

| 必查项 | 结论 |
| --- | --- |
| 三事实 | 见 project-profile（入口/0.3.0-rc.1/pnpm test） |
| 机械初筛 | exit 1（P1×1 / P2×4 / P3×1 / review×7），逐项处置见下表 |
| 环境交叉预检 | 默认 node v20 错配（`ERR_UNKNOWN_BUILTIN_MODULE` 亲现）→ nvm v22.23.2 放行；不动仓 |
| 测试基线 | $TMPDIR 全新 clone（clone 自本地路径，远端面已另证真实）`--frozen-lockfile` 1.2s 过 + **742 通过 \| 20 跳过（762）exit 0** → **基线可复现（绿），零缺陷项** |
| 插件页详细介绍 | locale zh/en + plugin-page 双卡在档（v0.2.1 ADR-0025 分离） |
| 发布自动化 | ci.yml + release.yml（OIDC TP，NPM_TOKEN 已销项）在档 |
| 断代面初筛 | migration 组命中：React 18 devDeps、engines.dsh 缺失（+人工面 15 条见 breakage 表） |

## 阶段 2 · 计划与进度

权威序 STATUS > roadmap > progress > plans > CHANGELOG 一致可判读：S41 ✅ 收官（v0.2.3 发布）、下一棒候选 S42。零「进度文档自相矛盾」缺口。已实现判定物充分（测试 762 例、Config 读取点、Remote 方法、提交史）。已知滞后一处：STATUS 发布面行记 origin/master=`d5d1294`，实际已推进 4 笔文档提交至 `bc2f2ae`（阶段 6 后随 C4 一并刷新）——P3 级记录项。

## 阶段 3 · 规范符合性（契约核对，目标线口径）

| 面 | 结论 |
| --- | --- |
| 导出形式 | named exports（name/inject/Config/apply），无 default 混用 ✓ |
| Config | Schemastery 双 schema（volatile 标注面完整）✓ |
| patch 双契约 | insert 信封 ✓（name == 包名，scoped 加引号）；disabled 仅 `web-search-deepseek` + `ui-settings-web-search` 两行——**`web-search-deepseek` 非 ui-settings-* 但有 ADR-0013 Decision 7（用户裁定官方 DeepSeek 搜索入口退役）在档 → 有意偏离，已核实记录**；三腿一致 ✓（client 注册 id 自清单 name 盖戳，v0.2.3 根修） |
| peer 双声明 | peer 六包同钉一域 ✓；devDeps 副本齐 ✓；**range 不覆盖 0.3.x → 本次适配主体（C1）** |
| 分发面 | files 白名单（lib/cordis.patch.yml/locale/双卡/README.en）✓；exports 暴露 `./locale/*.json` ✓ |
| 注入 | host：`inject=['web','credentials']` + 惰性 `ctx.inject(['settings'])` ✓；client：`dsh.client.inject` 三包 + 服务 id inject 五项 ✓；零违规 kind/零气泡污染 |
| 工程面 | client 四腿（exports/dsh.client/build:client/typecheck:client）齐 ✓ |
| git 健康 | master 干净 = origin；tag↔npm 对齐（v0.2.3 双侧）；LICENSE ✓ |

## 阶段 4 · 质量与风险

| 项 | 结论 |
| --- | --- |
| 测试基线归因 | 绿（见阶段 1），零「缺陷」项 |
| 历史密钥 | 初筛 history 组零命中（S31 曾清 x-access-token 残留；S41 🟡「未推送历史 token 值」在 STATUS 挂账——**既有挂账项维持，非本次新增**） |
| TS 构建链 | 仓有完整 typecheck/build 链（0.2.2-rc.5 面全绿史）；0.3.0-rc.1 面待 C 阶段实锚 |
| TODO/FIXME | 初筛 debt 组零命中静默合法 |
| README/docs 对账 | 初筛 docs 组两条 review：locale 文案对账（契约测试对齐在案）+ 描述截断（半机械）→ 人工核已核实；**README 兼容声明「0.3.x 不在域内」将随 C4 改写为在域内** |
| 空 catch ×5 | `src/client/dns-trace-store.ts:48`、`src/client/fetch-row.tsx:80`、`src/client/websearch-row.tsx:96`、`src/dns/intercept.ts:141`、`src/preset-authoring.ts:189` —— **交叉验证复核：五处块级 + 两处 promise 空回调（src/index.ts:209、src/chain/core.ts:216）共七处全部有理由注释** → 已核实记录（初筛机械计数不辨注释形态） |

## 差距汇总与处置表（→ 裁定输入）

| # | 级 | 项 | 处置建议 |
| --- | --- | --- | --- |
| G1 | P0 | peer 六包上界 `<0.3.0`（稳定版必拒）+ engines.dsh 缺失 | **修**（C1：追加 0.3 线 + engines.dsh 同域） |
| G2 | P0 | typert-protocol 钉 0.1.7-rc.2 vs 宿主 0.3.0-rc.1 | **修（C1 升钉）——B1 已定谳根因**：沙箱 web 组合树 boot 实录 `cannot get property "root" without inject @ provideInvocationAccessor → bindTypertRemote → new TypertRemoteService → new DshWsDnsRemote → apply`；宿主 cordis 4.2.0 对 `ctx.root` 加 inject 守卫，旧协议副本裸访问即抛、整条目不激活（=插件页「异常」）；插件自身 src 零 `ctx.root` 裸访问，断裂全部来自依赖副本 |
| G3 | P2 | devDeps 16 包 + React18 + cordis 4.1.0 全部低于目标线 | **修**（C1 对齐 0.3.0-rc.1 / react ^19.3.1 / cordis 4.2.0） |
| G4 | P2 | pnpm-lock schemastery specifier 漂移（3.19.0 vs `>=3.18.4 <4`） | **修**（C1 `pnpm install` 刷新 lockfile 同笔提交） |
| G5 | P2 | ci.yml/release.yml test 先于 build（L08 口径；产物断言测试以 skip 设计容忍） | **挂账**（发布链最小变更原则——本批为适配批；回看节点：下一治理批重排 typecheck→build→test） |
| G6 | P1 | 默认分支 master 非 main（模板视角） | **已核实记录·不修**（仓内 workflow 自洽触发 master + 399 处 master 引用；改名收益为零、风险面大；裁定维持） |
| G7 | P3 | STATUS 发布面行滞后（d5d1294 之后 6 笔：5 docs + 1 feat dd0c521——交叉验证勘正初报「4 笔文档提交」计数） | **修**（C4 已刷新，含勘正后计数） |
| G8 | review | client bundle id 为表达式盖戳（`JSON.stringify(manifest.name)`） | **已核实记录**（v0.2.3 根修设计，三腿等值已由 tests/client-identity.test.ts 守护） |
| G9 | review | typert-protocol 作运行时 dependencies（非 peer） | **已核实记录**（S29 三项通路技术定谳：strict codec 拒 src-json / gateway traceable proxy 下 #private 穿透抛错 / rolldown 不降级装饰器——正本 docs/sessions/2026-09-16-sessions-28-31-backfill.md:14；升钉 0.3.0-rc.1 延续该决策） |

## 待用户裁定项（计划批准即裁定，正本 ruling-record.md）

1. **目标宿主**：A 适配 0.3.x 全线（默认）/ B 锁旧线 / C 豁免过渡 —— 默认 **A**。
2. **版本号**：初拟 v0.3.0 minor；**用户改判 2026-12-17 → v0.2.4 patch**（机械兼容迁移非功能改动 + 0.3.0 数值三重撞车：宿主线/归档内部编号/S37 撤销稿——详见 ruling-record 改判行）。
3. **G5 挂账**回看节点确认；**G6 维持 master** 确认。
4. **生产面 D3**：desktop profile 重装须届时再确认（高危门控）。

## 附一：B1 沙箱诊断实录（2026-12-17）

- 隔离 `DSH_HOME` + 桌面 CLI（0.3.0-rc.1）：v0.2.3 tarball 装入成功（准入放行实证，peer 仅工具链 WARN）；`--dump-config` 树级全净（web 组合树 9 条 ui-settings 行，patch 层干净命中，`web` 行 provider 钉扎生效）；**web 应用 boot 30 秒实录激活断裂**（报错全文见 breakage 表 typert 行）。
- 附带定性：全新 CLI profile boot dsh-base 树时报 `patch: entry "ui-settings-web-search" not found` —— headless/base 树无 ui 行的**语境产物**（takeover-review 阶段 1 树行差注记同款），非桌面语境断裂，不定 P0。
- 沙箱收尾泄漏三查全过（DSH_HOME 删净 / 生产 profiles 对表无新增 / 兜底 find 唯一命中见下条）。

## 附二：清单外发现（泄漏兜底腿意外捕获，P3 测试卫生）

- **测试套件污染生产插件日志**：`src/chain-log.ts:20` 以 `process.env.DSH_HOME ?? homedir()/.dsh` 解析日志家目录，vitest 未设 DSH_HOME 时单测把链路行写进真实 `~/.dsh/logs/dsh-websearch.log`（实证：A3 基线 run 00:33:06 的写入行与 vitest `Start at 00:33:06` 精确同秒、30ms 成员预算为夹具特征）。处置：C2 加测试环境 DSH_HOME 隔离（vitest setup 一行）+ 本次披露（A3 已向该文件追加测试噪音行，日志文件非配置/凭据，无功能影响）。

## 附三：rc.1→rc.3 前瞻结论

npm pack `@deepseek-ai/dsh@0.3.0-rc.3` 包内 upgrade-guide 增量（v0.3.0-rc.1 `cua-bundle-retired`；v0.3.0-rc.2 `chat-tools`/`computer-use-skill`/`cua-default-enabled`/`cua-native-cleanup`）对本插件**零新增命中**（详见 breakage 表第二节）。
