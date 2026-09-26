import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
await build({ entryPoints:['tests/cromma-composer.test.tsx'], outfile:'node_modules/.cache/6owen-composer.test.mjs', bundle:true, packages:'external', platform:'node', format:'esm', jsx:'automatic', loader:{'.css':'empty'} })
execFileSync(process.execPath,['--import','./tests/composer-dom.mjs','node_modules/.cache/6owen-composer.test.mjs'],{stdio:'inherit'})
