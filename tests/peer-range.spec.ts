import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { satisfies } from 'semver'

/**
 * Peer-domain contract (ADR-0027, extended for the 0.3.x line in ADR-0028). The
 * host compatibility gate evaluates plugin peers (and `engines.dsh`, which
 * decides alone when present) with `includePrerelease: true`, so an explicit
 * pre-release pin is not a gate requirement: it is the record that this version
 * was rehearsed. The 0.2.2-rc.5 pin is provisional: only install and the
 * takeover switch are measured on it so far, its search and fetch leg is still
 * to do. The 0.3.0-rc.1 pin is rehearsed on the installed desktop host (S42
 * B1/D1); the 0.3.0-rc.3 pin rides on the D2 target-line sandbox rehearsal and
 * must be dropped from the range if that rehearsal does not happen. Every
 * `@deepseek-ai/dsh-*` peer range is asserted in three classes:
 *
 * - rehearsed, or a stable version inside the declared window: admitted under both
 *   semantics;
 * - rejected by the default semantics although the host gate admits it: unrehearsed
 *   pre-releases and the pre-release of the upper bound;
 * - rejected under both semantics.
 */
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  peerDependencies: Record<string, string>
  engines: { dsh?: string }
}

const PEER_PREFIX = '@deepseek-ai/dsh-'
const peers = Object.entries(pkg.peerDependencies).filter(([name]) => name.startsWith(PEER_PREFIX))
/** Options the host gate passes to `semver.satisfies` (plugin-compatibility.ts). */
const GATE = { includePrerelease: true } as const
/** The single admission-deciding range the host reads when present (ADR-0028). */
const ENGINE = pkg.engines.dsh

/**
 * Versions carrying an explicit pin: rehearsed on S32, S33, S38 and S42;
 * 0.2.2-rc.5 is pinned on S41's install and takeover evidence alone.
 */
const REHEARSED = [
  '0.1.5-rc.1', '0.1.5-rc.2', '0.1.5-rc.3',
  '0.1.6-alpha.1', '0.1.6-alpha.2',
  '0.1.7-alpha.1', '0.1.7-alpha.2', '0.1.7-rc.1', '0.1.7-rc.2',
  '0.2.0-rc.1', '0.2.0-rc.2',
  '0.2.2-rc.5',
  '0.3.0-rc.1', '0.3.0-rc.3',
] as const
/** Stable versions inside the declared stable window (range probes, not release claims). */
const STABLE_WINDOW = ['0.2.0', '0.2.9', '0.3.0', '0.3.9'] as const
/**
 * Versions the declared range rejects by default semantics although the host gate
 * admits them: unrehearsed pre-releases, and the pre-release of the upper bound.
 */
const GATE_ADMITS = ['0.2.1-rc.5', '0.2.2-rc.1', '0.2.2-rc.4', '0.2.3-alpha.2', '0.3.0-rc.2', '0.4.0-rc.1'] as const
/** Versions rejected under both semantics. */
const OUTSIDE = ['0.1.4.0', '0.1.8', '0.4.0', '0.4.5'] as const

/** The seven host seams this plugin binds; each declares the same peer range. */
const PEER_NAMES = [
  '@deepseek-ai/dsh-agent',
  '@deepseek-ai/dsh-credentials',
  '@deepseek-ai/dsh-settings',
  '@deepseek-ai/dsh-system-prompt',
  '@deepseek-ai/dsh-tools',
  '@deepseek-ai/dsh-typert-protocol',
  '@deepseek-ai/dsh-web',
]

describe('peer domain contract (ADR-0027)', () => {
  it('declares the seven host seams with one identical range', () => {
    expect(peers.map(([name]) => name).sort()).toEqual(PEER_NAMES)
    expect(new Set(peers.map(([, range]) => range)).size).toBe(1)
  })

  it.each([...REHEARSED, ...STABLE_WINDOW])('admits %s under both semantics', (version) => {
    for (const [, range] of peers) {
      expect(satisfies(version, range), `${version} default / ${range}`).toBe(true)
      expect(satisfies(version, range, GATE), `${version} gate / ${range}`).toBe(true)
    }
  })

  it.each(GATE_ADMITS)('lets the host gate admit %s although the declared range rejects it by default semantics', (version) => {
    for (const [, range] of peers) {
      expect(satisfies(version, range), `${version} default`).toBe(false)
      expect(satisfies(version, range, GATE), `${version} gate`).toBe(true)
    }
  })

  it.each(OUTSIDE)('rejects %s under both semantics', (version) => {
    for (const [, range] of peers) {
      expect(satisfies(version, range), `${version} default`).toBe(false)
      expect(satisfies(version, range, GATE), `${version} gate`).toBe(false)
    }
  })

  describe('engines.dsh admission (ADR-0028)', () => {
    it('declares one admission range identical to the peer face (it decides alone)', () => {
      expect(ENGINE).toBe(peers[0]?.[1])
    })

    it.each([...REHEARSED, ...STABLE_WINDOW, ...GATE_ADMITS])('host gate admits %s through engines.dsh', (version) => {
      expect(satisfies(version, ENGINE ?? '', GATE), `${version} engines.dsh gate`).toBe(true)
    })

    it.each(['0.1.4.0', '0.1.8', '0.4.0'])('host gate rejects %s through engines.dsh', (version) => {
      expect(satisfies(version, ENGINE ?? '', GATE), `${version} engines.dsh gate`).toBe(false)
    })
  })
})
