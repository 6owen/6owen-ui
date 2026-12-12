import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

export const read = file => readFile(file, 'utf8')
export const readJson = async file => JSON.parse(await read(file))
export const writeJson = (file, value) => writeFile(file, JSON.stringify(value, null, 2) + '\n')
export const hash = (data, length = 12) => createHash('sha256').update(data).digest('hex').slice(0, length)
export const version = async file => hash(await readFile(file))
export const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c])

export function fill(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw new Error(`Missing template value: ${key}`)
    return values[key]
  })
}

export const bundle = options => build({
  bundle: true, minify: true, jsx: 'automatic', format: 'esm',
  define: { 'process.env.NODE_ENV': '"production"' },
  supported: { 'template-literal': false },
  ...options,
})
