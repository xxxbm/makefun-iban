# makefun-iban

Entry for make.fun's "Fastest Bulk IBAN Checksum Validator in Node" bounty, $2 in USDC.
Bounty: https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9

Run: `node main.mjs` (or `main.ts`, which imports it). With `/input/<id>.in` files present it answers each in `/output/<id>.out`; otherwise it reads stdin and writes stdout. Per line it prints `<CC> VALID`, `<CC> INVALID`, or `XX INVALID` when fewer than two leading ASCII letters survive cleaning. Spaces are stripped and letters uppercased first; validity is length 15–34, shape `^[A-Z]{2}\d{2}[A-Z0-9]+$`, and the rearranged number congruent to 1 mod 97. The remainder is folded digit by digit in one pass — no big integers, no dependencies.

Public sample verified locally: GB82 WEST… → `GB VALID`, DE89 3704…01 → `DE INVALID`, `12345` → `XX INVALID`.

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/xxxbm/makefun-iban/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/xxxbm/makefun-iban/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
