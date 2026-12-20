---
title: "ADR-0029: npm 裸名被近似名政策拒绝——ADR-0007 包名决策的 supersede 记录"
status: accepted
date: 2026-12-21
type: arch
origin: 治理批（2026-12-21）；supersedes ADR-0007 决策 1（包名）
---

# ADR-0029: npm 裸名被近似名政策拒绝——ADR-0007 包名决策的 supersede 记录

## Status

accepted（2026-12-21）。本 ADR 是 supersede 记录：ADR-0007 本身不可变（immutable），其决策 1（包名 `dsh-websearch` unscoped）按本记录废止；决策 2（独立版本线）与决策 3（交付形态，后经 ADR-0026 演进为 OIDC 发布链）不受影响。

## Context

ADR-0007（2026-09-02）以当日 `npm view` 实测「`dsh-websearch` E404 未占用」为据，定包名为裸名 `dsh-websearch`，并明确排除 scope 版。2026-09-23 npm 发布批（Session 32）实况推翻该前提：

- 裸名 `dsh-websearch` 被 npm **近似名（防 typo-squatting）政策**拒绝——与既有包 `dsh-web-search` 过近；`npm view` 可用 ≠ 可注册。
- 按 npm 官方建议改用 scope 名，包以 **`@maricgeer/dsh-websearch`** 发布（0.1.2 起，public）。

正本证据：CHANGELOG 2026-09-23 条目「npm 发布批：@maricgeer/dsh-websearch@0.1.2 上架」；提交 `57b7f97`（package renamed @maricgeer/dsh-websearch (bare name rejected by npm typo-squatting policy vs dsh-web-search)）。

## Decision

ADR-0007 决策 1 的包名由裸名 `dsh-websearch` **改为 `@maricgeer/dsh-websearch`**（npm 分发名）。附带口径：

1. cordis 插件注册 id 仍为 `dsh-websearch`，provider id 仍 `dshws-` 前缀（ADR-0003 不变）。
2. 裸名形态以 `dsh-websearch-<ver>.tgz` 继续存在于 GitHub Release（profile 本地安装用，双名分发自 0.1.2 起在档）；被拒的只是 npm registry 上的裸名注册。
3. ADR-0007「Alternatives Considered」中「scope 版让包看起来像上游官方件」的顾虑不适用于个人 scope `@maricgeer`。

## Consequences

- 后续发版（ADR-0026 OIDC 链）发布 scoped 包；双名 tarball 校验（check-release 三方身份 PC6）覆盖两种形态。
- 教训已上升为技能级条目：dsh-plugin-dev `references/lessons.md` **L33**（npm 裸名发布被近似名政策拒绝，npm view 可用 ≠ 可注册，P2）。

## References

- `docs/decisions/adr-0007-package-name-version-delivery.md`（被 supersede 的决策 1；原文不改）
- CHANGELOG.md 2026-09-23「npm 发布批」条目；提交 `57b7f97`
- dsh-plugin-dev skill `references/lessons.md` L33
