import { readFile, writeFile } from 'node:fs/promises'

const template = await readFile('offline/index.html', 'utf8')
const script = await readFile('lib/offline/standalone.js', 'utf8')
if (!template.includes('<!-- app -->') || /<\/script/i.test(script)) throw new Error('Invalid offline bundle')
await writeFile('lib/liltloom.html', template.replace('<!-- app -->', () => '<script>' + script + '</script>'))
