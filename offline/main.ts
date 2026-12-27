import { example, inspectSample, stylePrompt } from '../src/sample.js'

const get = (id: string) => document.getElementById(id)!
const input = get('sample') as HTMLTextAreaElement
const draft = get('draft') as HTMLTextAreaElement
const copy = get('copy') as HTMLButtonElement
const demo = get('example') as HTMLButtonElement
const message = get('message')

function reset() {
  message.textContent = ''
  draft.value = ''
  draft.disabled = copy.disabled = true
  get('stats').textContent = '等待提取'
  get('length').textContent = input.value.length.toLocaleString('zh-CN') + ' / 12,000'
  demo.disabled = input.value.length > 0
}
input.addEventListener('input', reset)
draft.addEventListener('input', () => {
  copy.disabled = !draft.value.trim()
  message.textContent = ''
})
get('clear').onclick = () => { input.value = ''; reset(); input.focus() }
get('analyze').onclick = () => {
  reset()
  try {
    const result = inspectSample(input.value)
    get('stats').textContent = result.chars + ' 字  ·  句均约 ' + result.mean + ' 字  ·  ' + result.paragraphs + ' 段'
    draft.value = stylePrompt(result.suggestions)
    draft.disabled = copy.disabled = false
    message.textContent = '已提取 ' + result.suggestions.length + ' 条建议，可以直接修改。'
    if (window.innerWidth < 760) get('results').scrollIntoView({ block: 'start' })
  } catch (error) {
    message.textContent = (error as Error).message
    input.focus()
  }
}
demo.onclick = () => { input.value = example; get('analyze').click() }
copy.onclick = async () => {
  const selected = draft.value
  try {
    await navigator.clipboard.writeText(selected)
    if (selected === draft.value) message.textContent = '已复制，贴到写作任务前面就好。'
  } catch {
    draft.focus()
    draft.select()
    message.textContent = '已选中提示词，请按 ⌘C 或 Ctrl+C 复制。'
  }
}
window.addEventListener('pagehide', () => { input.value = ''; reset() })
reset()
