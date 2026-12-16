import { defineConfig } from 'vitest/config'

/**
 * Minimal vitest config (S06, S42): the `dsh-client-ui-primitives` client half
 * ships as a browser ModuleLoader envelope (`lib/client.js` reads
 * `window.__ModuleLoader__` at import time), so Node-side tests cannot require
 * the `/client` subpath directly. The alias routes test imports onto the
 * package's published `./src/*` export (`src/client/index.ts`); inlining that
 * package then routes its CSS-module imports through vite, which stubs them
 * for tests. The setup file polyfills `ResizeObserver` for jsdom (S32: hosts
 * measure the Tooltip through it; jsdom has no layout).
 */
export default defineConfig({
  resolve: {
    alias: {
      '@deepseek-ai/dsh-client-ui-primitives/client': '@deepseek-ai/dsh-client-ui-primitives/src/client/index.ts',
    },
  },
  test: {
    setupFiles: ['tests/setup-dsh-home.ts', 'tests/client/resize-observer-polyfill.ts'],
    server: {
      deps: {
        inline: [/@deepseek-ai\/dsh-client-ui-primitives/],
      },
    },
  },
})
