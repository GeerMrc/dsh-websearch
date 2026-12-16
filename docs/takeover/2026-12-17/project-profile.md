# 项目概况（takeover-review 模板② · 适配型接管 Session 42）

> 接管对象：`@maricgeer/dsh-websearch` v0.2.3（npm latest，2026-11-25 发布）。
> 接管性质：**跨线适配型接管**（DSH 宿主 0.2.x 线 → 0.3.x 线）。
> 取证日期：2026-12-17。本文为只读审核态产物；只读纪律解除范围见同目录 `ruling-record.md`。

## 第 0 步三事实

| 事实 | 值 | 取得方式 |
| --- | --- | --- |
| `dsh` CLI 入口 | `/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh`（存在） | `ls` 实测 |
| 宿主版本 | **0.3.0-rc.1**（`runtime/primary-runtime/runtime.json` `desktopVersion`；asar 内 `@deepseek-ai/dsh-desktop-host` = 0.3.0-rc.1） | asar/runtime.json 只读取证（CLI 直跑被会话权限拦截，版本同源） |
| 测试命令 | `pnpm test`（vitest run）；`packageManager: pnpm@11.7.0` | package.json scripts |

**环境交叉预检**：shell 默认 node v20.18.3 < pnpm engines ≥22.13（`ERR_UNKNOWN_BUILTIN_MODULE: node:sqlite` 亲现）——本机 nvm 已切 v22.23.2 + pnpm 11.28.5 放行；仓未代钉新 packageManager（处置：不动仓，执行环境侧切换）。

**基线自检行**：已装宿主 0.3.0-rc.1 = 技能知识基线上界（0.3.0-rc.1，核验 2026-12-14）→ 基线适用直接走；生态 dist-tags：`@deepseek-ai/dsh` `{alpha: 0.3.0-alpha.1, latest: 0.3.0-rc.3, next: 0.3.0-rc.3}` —— npm 线已越基线（rc.3），rc.1→rc.3 断代面走 npm pack 前瞻（见 breakage 表）；`@maricgeer/dsh-websearch` versions 止于 0.2.3（无 0.3.x）。

**目标宿主三态判定**：**跨线（适配型接管）** —— 目标线 0.3.x > 仓现 peer 线 0.2.x（断代条目命中），按 takeover-review 第 0 步表走「断代面初筛 + host-upgrade 四步闭环，收口后回阶段 5–7」。

## 仓现状盘点（阶段 1）

- **git**：master = `bc2f2ae401`（干净，= origin/master，ahead 0 / behind 0）；tags v0.1.0–v0.2.3（v0.2.3 → `d5d1294`）；远端 `origin = https://github.com/GeerMrc/dsh-websearch.git`（非本地路径，远端面真实）。
- **npm 对齐**：本地 0.2.3 == npm latest 0.2.3（`npm view` versions 实锚）；`npm owner` = maricgeer（本人，版本线归属无争议——S41 发布史在案）。
- **形态**：bundle 分发（`dsh.bundle.patch`）+ client 半区（`dsh.client.platform: web`，inject 三包，external ui-primitives）；ESM；tsdown 双产物（host ESM `lib/index.js` + client 单文件 CJS `lib/client.js`，react/react-dom external）。
- **测试基线**：见 `takeover-report.md` 阶段 1 节（A3 结论）。
- **治理**：STATUS.md / session-roadmap.md / progress-M1..M7 / dont-do.md / 27 ADR / 51 plans / 57 session 记录 / audit-logs 20 目录齐备；release.yml = OIDC trusted publishing（NPM_TOKEN 已销项）；ci.yml = master+PR 全量门。
- **docs/takeover/ 历史产物**：无（本目录为首个）。

## 异常现状（宿主 0.3.0-rc.1 上的 v0.2.3）

- 插件页状态徽章「**异常**」（用户截图 2026-12-17）。
- 插件自有日志 `~/.dsh/logs/dsh-websearch.log` mtime 2026-12-14 15:00 后零新行（宿主当日升级）；插件操作日志无 websearch 新记录。
- **准入未断**：宿主兼容门 `includePrerelease: true`（`packages/boot/app-boot/src/plugin-compatibility.ts:51-53`，0.3.0-rc.1 源码实证）放行 `>=0.2.0 <0.3.0` 区间内的 0.3.0-rc.1 —— 判定为**准入过、激活断**；确切激活报错由 B1 沙箱诊断复现取证。
