import { createHash } from 'node:crypto'

/** Stable SHA-256 hexadecimal fingerprint. */
export function fingerprint(value: string): string {
  return createHash('sha256').update(value).digest('hex')
}
