import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { rm } from 'node:fs/promises'

const output = 'node_modules/.cache/6owen-brickyard-footer.test.mjs'
try {
  await build({
    entryPoints: ['tests/brickyard-footer.test.tsx'], outfile: output,
    bundle: true, packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic',
    loader: { '.css': 'text' }, logOverride: { 'ignored-bare-import': 'silent' },
    plugins: [{ name: 'controlled-brickyard-scene', setup(build) {
      build.onResolve({ filter: /brickyard-footer\/scene\.js$/ }, () => ({ path: 'scene', namespace: 'controlled-brickyard' }))
      build.onLoad({ filter: /.*/, namespace: 'controlled-brickyard' }, () => ({ loader: 'js', contents: `
        export function createBrickyardScene(element, options) {
          const probe = globalThis.brickyardProbe;
          const instance = { element, options, disposed: 0, paused: [],
            dispose() { this.disposed++ }, setPaused(value) { this.paused.push(value) } };
          probe.instances.push(instance);
          if (probe.fail) throw new Error('WebGL unavailable');
          options.onState('ready');
          return instance;
        }
      ` }))
    } }],
  })
  execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })
} finally { await rm(output, { force: true }) }
