# Byte Ribbon Encoding Desk

An original fictional print archive and working local educational UTF-8 / Base64 grouping desk.

![Original abstract bit ribbon](site/art/cover.svg)

## Interaction

Select an invented short specimen or enter fictional text (24 UTF-16 code units maximum). Apply to trace bytes into six-bit groups and padding; Undo restores up to 20 applied sources, Reset returns ABC. The generated encoding is decoded locally for an exact round-trip receipt. The app does not accept arbitrary encoded input.

| Specimen | Byte count | Encoded | Padding |
| --- | --- | --- | --- |
| A | 1 | QQ== | 2 |
| AB | 2 | QUI= | 1 |
| ABC | 3 | QUJD | 0 |
| Aé | 3 | QcOp | 0 |

## Model

```mermaid
flowchart LR
 A[Fictional source] --> B[UTF-8 bytes]
 B --> C[Up to three bytes]
 C --> D[Six-bit groups]
 D --> E[Standard alphabet and padding]
 E --> F[Decode generated quartet]
 F --> G[Exact text receipt]
```

The implementation obtains UTF-8 bytes from standard URI percent encoding internally (no URL generated), then concatenates eight-bit representations for each block. Each six-bit group has its exact index and added zero-bit count. Padding equals signs complete the final quartet but encode no data. Decode uses arithmetic accumulation on the generated quartets, removes unused low bits, and decodes the restored bytes. Empty input produces no blocks. Reject unpaired surrogates rather than silently replace. Base64 is not encryption, secrecy or integrity.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent arithmetic quartet and manual codepoint UTF-8 oracle checks 1,592 bounded examples and all exact bit receipt fields; fixtures include empty, padding boundaries, Unicode, source limit and unpaired surrogates. Eight actual browser journeys verify literal DOM bytes, groups, added-zero labels, padding, exact decoded text, native touch/keyboard, draft/undo/reset, archive readiness, local GET-only and overflow. Hosted pending.

## Scope

Fictional specimens only. No files, arbitrary encoded inputs, external submission, analytics, persistence, URLs, export or execution. Original art and source. RFC 4648 technical reference. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
