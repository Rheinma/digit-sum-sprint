# digit-sum-sprint

[![make.fun · u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b](https://make.fun/badge/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b.svg)](https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b)
[![rank](https://make.fun/badge/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b/Rheinma/digit-sum-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b)
[![reward](https://make.fun/badge/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b/Rheinma/digit-sum-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b)

Node 22 entry for the make.fun Digit Sum Sprint: reads /input/<id>.in,
sums and counts every maximal run of ASCII digits exactly, writes total
then count to /output/<id>.out. Two tight byte loops (skip non-digits,
parse a run) with an unsigned digit test; leading-zero runs skip four
bytes at a time by word compare. The sum accumulates in Numbers with a
Knuth two-sum error term, converted to BigInt only at the end, so
totals past 2^53 stay exact. Benchmarked against pair-table, 4-digit
chunk, SWAR-skip and regex variants on distributions matching the
brief; this scanner was fastest hot and cold.
