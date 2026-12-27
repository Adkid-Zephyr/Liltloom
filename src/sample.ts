/** A one-off reading of a supplied draft. Shared by Settings and the offline page.
 * Return measurements and generated copy only, never excerpts or identifiers. */
import { containsLikelySecret, extractFeatures, nativeProseEligibility } from './features.js'

export const example = '我本来只想下楼买瓶水。\n结果走到河边，坐了两个小时。\n\n风有点大，咖啡也凉了。\n船开过去的时候，我居然还跟着挥了挥手。'

export function inspectSample(input: string) {
  const text = input.trim()
  if (text.length > 12000) throw new Error('这段超过了 12,000 字，请节选一段。')
  if (containsLikelySecret(text)) throw new Error('发现疑似密钥或密码，请删掉敏感内容再试。')
  if (text.replace(/\s/gu, '').length < 30) throw new Error('请多写几句，至少 30 个非空白字符。')
  if (!nativeProseEligibility(text).eligible || !/\p{Letter}/u.test(text)) {
    throw new Error('请换一段自己写的正文，去掉代码、日志和大段引用。')
  }

  const features = extractFeatures(text)
  const chars = [...text.replace(/\s/gu, '')].length
  const segments = text.split(/[。！？!?；;…\n]+|\.(?=\s|$)/u)
    .map(part => part.replace(/\s/gu, ''))
    .filter(part => /[\p{Letter}\p{Number}]/u.test(part))
  const mean = Math.round(segments.reduce((n, part) => n + [...part].length, 0) / Math.max(1, segments.length))
  const punctuation = features.cjkPunctuationCount + features.asciiPunctuationCount
  const suggestions: string[] = []
  if (segments.length >= 2) {
    suggestions.push(mean <= 20 ? '多用短句，一句说清一件事。'
      : mean <= 40 ? '保留中等长度的句子，意思说完再断句。'
        : '允许用长句把前因后果连起来，不必处处拆句。')
  }
  if (features.paragraphs >= 2) suggestions.push('话题或画面发生变化时，空一行再往下写。')
  if (features.bulletLines >= 2) suggestions.push('并列的信息分条写，保留简短的列表项。')
  else if (features.lines >= 3 && features.lines > features.paragraphs) suggestions.push('顺着说话的停顿换行，别把几句话挤在一起。')
  if (punctuation >= 3 && features.cjkPunctuationCount / punctuation >= 0.8) suggestions.push('中文用全角标点。')
  if (features.questionCount >= 2) suggestions.push('可以用问句带出下一层意思。')
  if (features.emojiCount > 0) suggestions.push('可以在合适的地方带一点表情。')
  if (features.exclamationCount === 0 && segments.length >= 4) suggestions.push('语气平一点，少用感叹号。')
  if (!suggestions.length) throw new Error('目前还看不出稳定的断句习惯，请换一段有几句完整表达的文字。')
  return { chars, mean, paragraphs: features.paragraphs, lines: features.lines, suggestions }
}

export function stylePrompt(rules: readonly string[]): string {
  return ['请按下面的习惯帮我改稿，保留原意、事实和不确定的地方，不添经历。', ...rules].join('\n')
}
