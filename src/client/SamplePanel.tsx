import { useState } from 'react'
import { example, inspectSample } from '../sample.js'

/** The original never crosses RPC. A user can save each reviewed rule separately. */
export function SamplePanel({ review }: { review: (statement: string) => void }) {
  const [text, setText] = useState('')
  const [result, setResult] = useState<ReturnType<typeof inspectSample>>()
  const [error, setError] = useState('')
  function change(value: string) {
    setText(value)
    setResult(undefined)
    setError('')
  }
  return (
    <div className="sm-section">
      <h3>用一段旧文试试</h3>
      <p className="sm-muted">贴一段自己写的文字，30 至 12,000 字。只在本页统计，原文不会写入语织或发给模型。</p>
      <textarea className="sm-textarea" aria-label="旧文原文" value={text} spellCheck={false}
        placeholder="比如你以前写过的一条笔记…" onChange={event => { change(event.currentTarget.value) }} />
      <div className="sm-actions">
        <button type="button" className="sm-btn" data-primary="true" onClick={() => {
          try { setResult(inspectSample(text)) } catch (cause) { setError((cause as Error).message) }
        }}>提取风格</button>
        {text === '' ? <button type="button" className="sm-btn" onClick={() => { change(example) }}>填入示例</button>
          : <button type="button" className="sm-btn" onClick={() => { change('') }}>清空输入</button>}
      </div>
      {error && <div role="alert" className="sm-banner sm-error">{error}</div>}
      {result && <>
        <p className="sm-muted">这段共 {result.chars} 字 · 平均每句约 {result.mean} 字 · {result.paragraphs} 段。选一条去编辑，确认添加后才会保存。</p>
        {result.suggestions.map(rule => <div key={rule} className="sm-row sm-card">
          <span>{rule}</span><button type="button" className="sm-btn" onClick={() => { review(rule) }}>去编辑</button>
        </div>)}
      </>}
    </div>
  )
}
