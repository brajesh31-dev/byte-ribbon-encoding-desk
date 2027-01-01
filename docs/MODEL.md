# Model contract

inspect(text) validates string length≤24 UTF-16 units and well-formed Unicode. Derive UTF-8 percent bytes internally; block≤3 bytes, concatenate eight-bit strings, six-bit groups with added right zero bits. Index standard alphabet and final quartet padding. Decode only generated output with arithmetic accumulators and strict UTF-8 percent decoding. Return bytes, block receipts, encoding, decoded text and padding. Empty is valid. No URL produced.
