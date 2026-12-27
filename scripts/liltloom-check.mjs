#!/usr/bin/env node
/** Read-only CLI diagnostics. No model calls, config dumps or user paths in the report. */
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

export const targets = ['0.2.2-rc.5', '0.3.0-rc.5', '0.4.0-rc.1']

function run(command, args) {
  // Windows npm shims need cmd. All commands and arguments are fixed literals.
  const result = spawnSync(command, args, {
    encoding: 'utf8', timeout: 20000, maxBuffer: 4 * 1024 * 1024,
    windowsHide: true, shell: process.platform === 'win32',
    env: { ...process.env, NO_COLOR: '1' },
  })
  return result.status === 0 ? result.stdout.trim() : ''
}

export function diagnose(node, invoke) {
  const [major, minor, patch] = node.split('.').map(Number)
  const nodeOK = (major === 24 && (minor > 22 || (minor === 22 && patch >= 3)))
    || major > 26 || (major === 26 && (minor > 13 || (minor === 13 && patch >= 1)))
  const notes = []
  if (!nodeOK) notes.push('请先切换到 Node 24.22.3 以上的 24.x 或 Node 26.13.1 以上版本。')
  const pnpm = invoke('pnpm', ['--version']).match(/^\d+\.\d+\.\d+$/m)?.[0]
  if (!pnpm) notes.push('未能启动 pnpm。安装 pnpm 11 后重新打开终端。')
  const dsh = invoke('dsh', ['--version']).match(/\b\d+\.\d+\.\d+(?:-[\w.-]+)?\b/)?.[0]
  if (!dsh) notes.push('未能启动 dsh。请检查 Node 和 DSH CLI 是否安装在当前终端。')
  else if (!targets.includes(dsh)) notes.push('未验证该版本。请先备份，按 README 选择支持的 DSH Web 版本。')
  else {
    const config = invoke('dsh', ['--profile', 'web', '--dump-config'])
    if (!config) notes.push('无法读取 Web 配置。请在本机检查 dsh --profile web --dump-config 的错误，不要公开完整输出。')
    else for (const [name, fix] of [
      ['storage-domain', 'Web 配置缺少 storage-domain。请检查是否在使用自定义配置。'],
      ['liltloom', 'Web 配置里没有语织。请在安装包所在目录执行 README 中的安装命令。'],
    ]) {
      const ids = Array.from(config.matchAll(/^\s*-?\s*id:\s*['"]?([\w.-]+)['"]?\s*$/gm), match => match[1])
      if (!ids.includes(name)) notes.push(fix)
    }
  }
  return { version: 'Node ' + node + ' · pnpm ' + (pnpm || '?') + ' · DSH ' + (dsh || '?'), notes }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const report = diagnose(process.versions.node, run)
  console.log(report.version)
  if (report.notes.length) {
    for (const note of report.notes) console.log('• ' + note)
    process.exitCode = 1
  } else console.log('Web 配置已包含语织。重启 dsh --profile web，在设置里确认「语织已连接」。')
}
