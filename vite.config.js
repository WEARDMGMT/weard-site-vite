import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'

// The React plugin pre-bundles the JSX runtime in dev, which would load a second, empty copy of the
// translator. Load ours from source instead.
const oneTranslator = {
  name: 'weard-one-translator',
  enforce: 'post',
  configResolved(config) {
    for (const deps of [config.optimizeDeps, ...Object.values(config.environments ?? {}).map((e) => e.optimizeDeps)]) {
      if (deps?.include) deps.include = [...new Set([...deps.include.filter((id) => !id.startsWith('@weard-i18n')), 'react/jsx-runtime', 'react/jsx-dev-runtime'])]
      if (deps) deps.exclude = [...new Set([...(deps.exclude ?? []), '@weard-i18n/jsx-runtime', '@weard-i18n/jsx-dev-runtime'])]
    }
  },
}

export default defineConfig({
  base: '/',
  // JSX goes through src/i18n/jsx, which translates page text on the Chinese addresses.
  plugins: [react({ jsxImportSource: '@weard-i18n' }), oneTranslator],
  resolve: { alias: { '@weard-i18n': fileURLToPath(new URL('./src/i18n/jsx', import.meta.url)) } },
})
