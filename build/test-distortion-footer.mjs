import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { rm } from 'node:fs/promises'

const output = 'node_modules/.cache/6owen-distortion-footer.test.mjs'
try {
  await build({
    entryPoints: ['tests/distortion-footer.test.tsx'], outfile: output, bundle: true,
    packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'text' },
    logOverride: { 'ignored-bare-import': 'silent' },
    plugins: [{ name: 'controlled-distortion-effect', setup(build) {
      build.onResolve({ filter: /^\.\/effect$/ }, () => ({ path: 'effect', namespace: 'controlled-distortion' }))
      build.onLoad({ filter: /.*/, namespace: 'controlled-distortion' }, () => ({ contents: `
        export function createDistortionEffect(node, options) {
          const probe=globalThis.distortionProbe;
          if(probe.fail)throw new Error('WebGL unavailable');
          const instance={node,options,destroyed:0,paused:[],destroy(){this.destroyed++},setPaused(value){this.paused.push(value)}};
          probe.instances.push(instance);options.onReady(true);return instance;
        }
      ` }))
    } }],
  })
  execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })
} finally { await rm(output, { force: true }) }
