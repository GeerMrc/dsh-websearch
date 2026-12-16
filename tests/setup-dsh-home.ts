import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * Pin the suite's harness home to a throwaway directory (S42). The chain file
 * log resolves `$DSH_HOME ?? ~/.dsh`; without this pin the suite appends its
 * fixture lines (30ms member budgets, key draws) to the real home's plugin
 * log — caught by the takeover leak sweep when a baseline run's writes landed
 * in `~/.dsh/logs/dsh-websearch.log` at the exact second vitest started.
 */
process.env.DSH_HOME = mkdtempSync(join(tmpdir(), 'dshws-vitest-home.'))
