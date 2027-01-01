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

Independent arithmetic quartet and manual codepoint UTF-8 oracle checks 1,592 bounded examples and all exact bit receipt fields; fixtures include empty, padding boundaries, Unicode, source limit and unpaired surrogates. Eight actual browser journeys verify literal DOM bytes, groups, added-zero labels, padding, exact decoded text, native touch/keyboard, draft/undo/reset, archive readiness, local GET-only and overflow. The actual [Pages workflow 53177336537](https://github.com/brajesh31-dev/byte-ribbon-encoding-desk/actions/runs/53177336537) passed both model suites and eight browser journeys at source commit `3ca5dab3ec641c867d658ed05ce91a7203438202`. [CodeQL](https://github.com/brajesh31-dev/byte-ribbon-encoding-desk/actions/runs/53177336543) successfully analyzed JavaScript/TypeScript and Actions. See [verification evidence](docs/TESTING.md).

## Scope

Fictional specimens only. No files, arbitrary encoded inputs, external submission, analytics, persistence, URLs, export or execution. Original art and source. RFC 4648 technical reference. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Explore the live specimen

[Open the encoding desk](https://brajesh31-dev.github.io/byte-ribbon-encoding-desk/bench.html) or browse the [original illustrated specimens](https://brajesh31-dev.github.io/byte-ribbon-encoding-desk/work.html).

1. ABC starts with three bytes, one block and zero padding. The receipt shows QUJD and the exact round trip. Each blue tile represents one eight-bit byte; ochre tiles visualize six-bit groups.
2. Select A. The old applied trace stays visible until you press Apply specimen. The receipt then shows one byte, one block and two padding marks. The final meaningful group labels four added zero bits.
3. Select AB and apply. The receipt shows two bytes, one block and one padding mark. The final meaningful group adds two zero bits.
4. Select Aé and apply. Two visible characters occupy three UTF-8 bytes and one complete block; the decoded receipt remains the original text. This illustrates why character count and encoded byte count need not agree.
5. Clear the fictional source and apply. Zero bytes and zero blocks are valid. Undo restores the last applied specimen; Reset restores ABC.

## Design and accessibility

Color distinguishes byte groups, six-bit groups and padding, but the text labels independently report the same facts. The ribbon is a series of bounded blocks rather than a single long unbreakable row, and the source form remains native and labeled. Use the visual receipts to understand the difference between input bytes, the six-bit view and non-data padding. The reversible draft and applied state prevent a changed specimen from silently replacing an existing receipt.

## Deliberate boundaries

Only short, invented text is intended. No encoded file or arbitrary encoded text input is accepted. The displayed decode is exclusively the app's immediately generated encoding; no URL construction, export, analytics, external submission, storage or active-content execution is provided. Base64 is a representation, not encryption, privacy, authentication or integrity verification. RFC 4648 informs the educational technique; this app is not a security or interoperability certification.

## Project map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Bounded pure specimen encoding, grouping and generated round trip |
| `site/app.mjs` | Literal DOM receipts, draft Apply, Undo and Reset |
| `site/bench.html` | Native form, receipt and visual bit ribbon |
| `site/work.html` | Fictional illustrated specimen archive |
| `tests/model.test.mjs` | Independent code-point and grouping oracle |
| `tests/browser.cjs` | Eight responsive real browser journeys |

[Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Notice](NOTICE.md)
