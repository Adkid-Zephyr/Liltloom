import { defineConfig } from 'tsdown'

const pluginId = 'liltloom'
const externals = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-web-react',
] as const

export default defineConfig([{
  name: `${pluginId}/client`,
  entry: { client: 'src/client/index.tsx' },
  outDir: 'lib',
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  dts: false,
  sourcemap: true,
  clean: false,
  external: [...externals],
  noExternal: (id: string) => externals.includes(id as typeof externals[number]) ? undefined : true,
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
  },
  outputOptions: {
    entryFileNames: 'client.js',
    banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(pluginId)}, factory: (require) => {`,
    footer: 'return module.exports; } });',
    intro: 'var module = { exports: {} }; var exports = module.exports;',
  },
}, {
  name: 'liltloom/offline',
  entry: { standalone: 'offline/main.ts' },
  outDir: 'lib/offline',
  format: 'iife',
  platform: 'browser',
  target: 'es2022',
  dts: false,
  clean: false,
  outputOptions: { entryFileNames: 'standalone.js' },
}])
