# Test strategy

Independent code-point UTF-8 encoder and arithmetic quartet reference over 1,592 examples (all strings of length0–3 from eleven invented tokens plus 128 ASCII codepoints). Compare bytes, encoding, round trip, padding and bit reconstruction. Tests cover size and malformed UTF-16. Hosted browser four widths × both motion preferences verifies literal groups, keyboard/touch, state, archive wait, no outside requests and no overflow. 

## Verified evidence — 2027-01-01 UTC

Source commit tested: `3ca5dab3ec641c867d658ed05ce91a7203438202`.

| Gate | Observed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/byte-ribbon-encoding-desk/actions/runs/53177336537) | Passed; verification job 164672857501, deploy job 164672999496 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed at four viewport widths × both motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/byte-ribbon-encoding-desk/actions/runs/53177336543) | JavaScript/TypeScript and Actions scans passed and uploaded |
| Additional independent model oracle | 15,628 inputs, 464,562 assertions across Unicode, byte counts, groups, exact padding, reversible text and boundary rejection |

The supplementary oracle used independently generated short text from ASCII and multibyte character sets plus invalid size and unpaired-surrogate boundaries. It verified actual source-byte values, encoded representation, reconstructed text, padding count, and consistent group widths. These checks are bounded to the declared scope rather than proof for unrestricted text or arbitrary encodings.

## Actual deployed browser journey

The public bench was opened directly. Default ABC displayed 3 bytes / 1 blocks / 0 padding, QUJD and exact round trip. Selecting A only changed the draft; Apply displayed 1 byte, 2 padding and the four-added-zero label. AB displayed 2 bytes, 1 padding and two added zeros. Aé displayed 3 bytes, QcOp and no padding. Empty input showed zero bytes and blocks; Undo restored Aé and Reset restored ABC. No application-origin console errors or document horizontal overflow were observed.

GitHub showed zero open dependency vulnerability, malware, code scanning and secret scanning alerts, one main branch, no open pull requests and no open issues. These are observations, not a guarantee of security.

## Reproduction

Run the deterministic model suites with `npm test`. Use the pinned development-only browser tool in the README and an available Chromium executable through `CHROMIUM_PATH` to reproduce the native interaction journeys. The browser fixture uses local invented text, tests the visual byte groups and added-zero labels, keyboard and touch actions, archive readiness, route handling and constrained local GET requests. It requires no personal data or network service.
