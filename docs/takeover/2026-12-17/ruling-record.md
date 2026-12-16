# 裁定记录（takeover-review 模板⑧ · Session 42）

> 裁定依据：用户于 2026-12-17 批准《dsh-websearch 宿主 0.3.x 线适配接管计划（Session 42 · 适配型接管）》（ExitPlanMode 批准，本会话）。此前 AskUserQuestion 两项未获答复，按计划所列推荐默认值裁定，批准动作即裁定生效。

| 裁定项 | 选项 | 结论 | 依据 |
| --- | --- | --- | --- |
| 目标宿主 | A 适配 0.3.x 全线 / B 锁旧线 / C 豁免过渡 | **A**：peer 追加 `0.3.0-rc.1 \|\| 0.3.0-rc.3 \|\| >=0.3.0 <0.4.0`（保留旧线），新增 `engines.dsh: ">=0.1.5-rc.1 <0.4.0"` 同域独裁；rc.2 不单独钉（rc.3 覆盖演练） | host-upgrade §2 双声明 + 用户指令「优先处理插件随官方版本迭代升级」 |
| 版本号 | v0.3.0 minor / v0.2.4 patch | 初裁 **v0.3.0（minor）**（计划批准）；**改判 2026-12-17 用户裁定 → v0.2.4（patch）** | 改判依据：仓 ADR-0020 严格阶梯（断代项=机械兼容迁移，非功能扩展/大架构变更）+ 数值巧合声明（见下） |
| G5（CI test 先于 build） | 本批修 / 挂账 | **挂账**：发布链最小变更原则（本批为适配批）；回看节点 = 下一治理批（重排 typecheck→build→test） | 本记录 |
| G6（默认分支 master） | 改名 main / 维持 | **维持 master**（仓内 workflow 自洽触发 master；399 处引用；改名零收益大风险面） | 本记录 |
| 生产面 D3（~/.dsh desktop profile 重装） | 届时确认 | **门控保留**：执行前须再次向用户复述指令留痕（仓宪法高危命令门控） | 仓 AGENTS.md |
| 清单外·测试日志污染（附二） | 本批修 / 挂账 | **本批修**（vitest 环境 DSH_HOME 隔离，一行 setup） | 本记录 |

## 只读纪律解除白名单

1. `package.json`：peerDependencies 六包追加 0.3 线、engines 增 `dsh` 键、devDependencies 对齐 0.3.0-rc.1 线（含 react 19 系）、dependencies 的 typert-protocol 升钉、`pnpm-lock.yaml` 同笔刷新。
2. `tests/peer-range.spec.ts`（契约红→绿）及受断代影响的测试件。
3. `src/`：断代修复实锚面（typecheck/沙箱暴露才动）+ 测试日志卫生（vitest setup）。
4. 文案联动：`README.md` / `README.en.md` / `docs/plugin-page.zh.md` / `docs/plugin-page.en.md` 兼容句与安装节、`docs/STATUS.md` 上游现势行。
5. 治理产物：`docs/takeover/2026-12-17/*`、`docs/upgrade/2026-12-17-breakage.md`、`docs/decisions/adr-0028*`、`docs/plans/*s42*`、session 记录、`CHANGELOG.md` 补记行（裁定结果与整改事实）。
6. 发布提交（版本号 bump + UA + CHANGELOG 同笔）**待用户终审后**另行执行。

伴生改动超出白名单时：小伴生在白名单追加一行（注明因果）；结构性新变化回重新裁定。

**版本号数值巧合声明（改判附带，2026-12-17）**：插件版本阶梯与宿主版本号**相互独立**——v0.2.4 由本仓 house 阶梯（0.2.3→patch）导出，非对 DSH 0.3.x 的版本同步；初拟 v0.3.0 系「0.2.3 下一 minor 的算术值」与宿主 0.3.x 撞车，且与本仓历史两处 0.3.0（ADR-0020 归档内部编号参数批、S37 撤销稿）重号——三重撞车即改判动因之一。

**伴生追加（执行期独立审核 AWC 意见清偿，2026-12-17）**：
- `tsdown.client.config.ts`：白名单 #3 实锚面伴生——`/client` 导入迁移后 rolldown 对 ModuleLoader 信封静态解析导出报 MISSING_EXPORT，external 匹配子路径（因果链 session-42 记录④/⑥）。
- `vitest.config.ts`：白名单 #3 测试适配伴生——`lib/client.js` 为浏览器信封，Node 侧测试须 alias 至包发布面 `./src/*` 出口 + setupFiles 挂 DSH_HOME 钉。
- `docs/session-roadmap.md`：白名单 #5 治理产物伴生——S43 行登记（Session 42 执行面收官）。
- 提交集勘正：分支共**八笔**（d0fb2e3..86645b9，末笔 plans 索引锚晚于审核首轮取证落笔——本行即冻结口径）。

- 日期：2026-12-17
- 审核会话标识：ZCode sess_98420258-1350-45cb-8dae-273d3a228e6c（规划/执行主上下文；交叉验证独立 subagent 在档）
