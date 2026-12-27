import { describe, expect, it } from 'vitest'
import { example, inspectSample, stylePrompt } from '../src/sample.js'

describe('local writing sample', () => {
  it('derives editable observations without echoing the sample', () => {
    const sample = inspectSample(example)
    expect(sample).toMatchObject({ paragraphs: 2, lines: 4, chars: 55, mean: 13 })
    expect(sample.suggestions).toHaveLength(5)
    expect(stylePrompt(sample.suggestions)).toContain('全角标点')
    expect(JSON.stringify(sample)).not.toContain('河边')
  })

  it('uses actual punctuation and line breaks rather than a fixed prompt', () => {
    const sample = inspectSample('1. 我们真的需要一个更大的背包吗？\n2. 明天就要出发了，现在去买还来得及吗？')
    expect(sample.suggestions.join('')).toContain('分条')
    expect(sample.suggestions.join('')).toContain('问句')
    expect(sample.suggestions.join('')).not.toContain('空一行')
  })

  it.each([
    ['很短', '30'],
    ['长'.repeat(12001), '12,000'],
    [example + ' api_key=sk-not-a-real-key-just-fixture', '密钥'],
    ['> ' + example.replaceAll('\n', ' '), '正文'],
    ['~'.repeat(40), '正文'],
  ])('explains rejected input %#', (sample, message) => {
    expect(() => inspectSample(sample)).toThrow(message)
  })
})
