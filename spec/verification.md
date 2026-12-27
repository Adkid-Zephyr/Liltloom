# 0.3.0 verification · 2026-12-27

Local environment: macOS arm64, Node 24.24.0, pnpm 11.25.0. Build baseline: DSH 0.3.0-rc.5. The package under test used the v1 storage and export schemas.

| Check | Result |
| --- | --- |
| Regression | DSH 0.3.0-rc.5 rejected the previous 0.2.0 tarball on its DSH peer range and rolled back the install |
| Local checks | TypeScript, 38 Vitest checks, 3 diagnostic checks, production build |
| DSH 0.2.2-rc.5 | Install, peers, composed Web config, real boot, Settings, extract, save and preview passed after correcting an HTTP 405 on the original channel |
| DSH 0.3.0-rc.5 | Same Web checks passed |
| DSH 0.4.0-rc.1 | Same Web checks passed |
| Standalone | Opened the generated HTML in Chrome on loopback, ran the example, copied the prompt and cleared the page |

Each Web check installed the same prebuilt tarball into a distinct temporary DSH Home. No peer exemption was used. In each UI the built-in 55-character example returned five suggestions. One selected rule appeared in the preview and the on-disk domain, with no example body in the domain. The CLI checker detected all three Web profiles.

These checks used synthetic text and no model credentials. They do not measure a model's writing quality. Desktop, TUI, other host versions, remote listeners, Windows and Linux UI sessions were not tested in this run.

---

# MVP Verification Record

Date: 2026-08-14 (Asia/Shanghai)

## Target

- DeepSeek Harness source commit: `47f943859bef60e4160492346772ded9b24f765a`
- Source package version: `0.1.0-rc.5`
- Public packages used for standalone plugin development: `0.1.0-rc.6`
- Product/package: `liltloom@0.2.0`
- Maintained adapter under test: DeepSeek Harness Web
- Node requirement: `^22.19.0 || >=24`

The peer range intentionally supports DSH `>=0.1.0-rc.5 <0.2.0`. Host APIs are optional pnpm peers because DSH supplies and resolves them; Cordis service injection remains the runtime requirement.

## Automated release checks

`pnpm run check` passed:

- TypeScript strict typecheck;
- 6 Vitest files;
- 26 keyless tests, including direct loading of the host-neutral core export;
- production TypeScript build.

`pnpm pack --dry-run` passed and contained the compiled `lib`, bundle patch, README, MIT license, complete SDD, and all 11 JSON Schemas.

## Clean tarball installation

The built `liltloom-0.2.0.tgz` was installed into a new temporary DSH Home and Web profile with:

```sh
DSH_HOME=<fresh-home> pnpm dsh plugin --profile web add /absolute/path/liltloom-0.2.0.tgz
```

Results:

- clean exit;
- no install peer warning;
- `pnpm dsh plugin --profile web peers check`: `No peer dependency issues found`;
- `pnpm dsh --profile web --dump-config` contained the `# == liltloom` layer, `id: liltloom`, `name: liltloom`, and all v1 resource settings.

## Real boot and storage

The clean tarball profile started keylessly with `--host 127.0.0.1 --port 0`. DSH printed a live loopback URL, an HTTP GET to `/` succeeded, and the initialized domain asserted:

```text
domain = style_memory@1
observationState = learning
invocationMode = explicit
modelToolEnabled = false
deepStyleEnabled = false
analysisEnabled = false
```

The process was then terminated intentionally with `SIGINT`; exit 130 is the expected result of that verification stop, not a startup failure.

## Native client and browser verification

A second clean tarball profile was booted on an OS-selected loopback port. The HTML boot catalog named `liltloom`, `/plugins/liltloom/client.js` returned HTTP 200, and the `/liltloom-rpc` channel returned a successful structured status response. Peer checking again reported no issues.

The real DSH Web UI was exercised in the in-app browser:

- `Settings → Plugins → Liltloom` mounted the two-thread mark, compact summary, and all five views;
- a rule was added, edited inline, saved, and removed through the in-page second confirmation;
- the preview compiled the edited rule without starting a model turn;
- Deep Style displayed an explicit in-page consent action and could be cancelled without mutation;
- the Advanced view exposed `主动读取样本` before any exemplar-body request;
- the Data view kept clear disabled until the user enters `DELETE`;
- a fresh page reported zero browser-console errors.

The portable-core package was independently installed into a fresh temporary profile. `--dump-config` showed `id: liltloom` and `name: liltloom`; the Web root and `/plugins/liltloom/client.js` both returned HTTP 200. The legacy adapter-specific package artifact was not enabled alongside Liltloom because both intentionally share the durable `style_memory` domain.

## Portable core boundary

The published package contains `lib/core.js` and `lib/core.d.ts`, exported as `liltloom/core`. Its module graph contains the portable vocabulary, Zod schemas, eligibility checks, feature extraction, deterministic rule derivation, and Style Context compiler. The DSH `defineDomain` declaration now lives in `src/dsh-domain.ts` and is absent from the core entry point. A package test imports the core surface directly and exercises its principal exports.

## Compatibility-specific evidence

Integration tests compose real DSH `storage`, `storage-json`, `storage-domain`, `session`, `system-prompt`, `tools`, and `commands` services with the plugin. They verify dynamic-context assembly directly. Source review of the target commit confirms prompt assembly currently precedes `agent/pre-step`; the implementation therefore captures current-message style opt-out at `agent/inbox/inserted` and does not depend on `pre-step` for same-step context.
