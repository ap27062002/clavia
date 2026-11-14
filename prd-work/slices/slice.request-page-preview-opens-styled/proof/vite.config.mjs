// Harness for the real-browser proof: mounts the app's own VersionDocxView with '@/data' mocked (the
// live doc's revision read and the Word file make). APP_SRC picks the app source (this branch, or an
// extract of origin/main to see the flash before the fix). Run from app/: npx vite --config <this>.
import path from 'path'
import { fileURLToPath } from 'url'
const here = path.dirname(fileURLToPath(import.meta.url))
const app = path.resolve(here, '../../../../app')
const src = process.env.APP_SRC || path.join(app, 'src')
const nm = path.join(app, 'node_modules')
export default {
  root: here,
  publicDir: path.join(here, 'files'),
  cacheDir: path.join(nm, '.vite-proof'),
  esbuild: { jsx: 'automatic' },
  // the vendored SDK reads process.env (as the app's own vite.config.ts defines it)
  define: { 'process.env': JSON.stringify({ NODE_ENV: 'development' }) },
  server: { port: Number(process.env.PORT || 5261), strictPort: true, fs: { strict: false } },
  resolve: {
    alias: [
      { find: /^@\/data$/, replacement: path.join(here, 'mockData.ts') },
      { find: /^@\/realData$/, replacement: path.join(src, 'data/index.ts') },
      { find: /^@\//, replacement: src + '/' },
      { find: /^react$/, replacement: path.join(nm, 'react') },
      { find: /^react\/(.*)$/, replacement: path.join(nm, 'react') + '/$1' },
      { find: /^react-dom\/(.*)$/, replacement: path.join(nm, 'react-dom') + '/$1' },
    ],
    dedupe: ['react', 'react-dom'],
  },
}
