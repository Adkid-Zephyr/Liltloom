import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { diagnose, targets } from './liltloom-check.mjs'

const config = "- id: storage-domain\n- id: liltloom\n  private: never-print-this"
const environment = (version, dump = config) => (cmd, args) =>
  cmd === 'pnpm' ? '11.25.0' : args.includes('--version') ? version : dump

test('supported DSH versions match the manifest and never echo configuration', () => {
  const manifest = JSON.parse(readFileSync('package.json', 'utf8'))
  assert.deepEqual(manifest.engines.dsh.split(' || '), targets)
  for (const v of targets) {
    const result = diagnose('24.24.0', environment(v))
    assert.deepEqual(result.notes, [])
    assert.doesNotMatch(JSON.stringify(result), /never-print-this/)
  }
})
test('flags missing tools and version mismatches', () => {
  assert.equal(diagnose('26.7.0', () => '').notes.length, 3)
  assert.equal(diagnose('24.22.3', environment('0.1.0-rc.6')).notes.length, 1)
})
test('does not report a missing or similarly named plugin as present', () => {
  assert.equal(diagnose('26.13.1', environment(targets[0], config.replace('liltloom', 'liltloom-test'))).notes.length, 1)
  assert.equal(diagnose('24.24.0', environment(targets[0], '')).notes.length, 1)
})
