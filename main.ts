import fs from 'node:fs';

// Sum and count every maximal run of ASCII digits in /input/<id>.in,
// writing the exact total then the count to /output/<id>.out.
// Each run is below 2^53, so a run's value is exact in a Number.
// The running sum stays in a Number capped at 4.5e15 (two such values
// still add exactly below 2^53); larger pieces move into a BigInt.
const CAP = 4.5e15;

function scanBytes(buf) {
  let count = 0, lo = 0, hi = 0n, v = 0, inRun = false;
  const n = buf.length;
  for (let i = 0; i < n; i++) {
    const c = buf[i] - 48;
    if (c >= 0 && c <= 9) {
      v = v * 10 + c;
      inRun = true;
    } else if (inRun) {
      inRun = false;
      count++;
      if (v > CAP) hi += BigInt(v);
      else {
        lo += v;
        if (lo > CAP) { hi += BigInt(lo); lo = 0; }
      }
      v = 0;
    }
  }
  if (inRun) {
    count++;
    if (v > CAP) hi += BigInt(v);
    else lo += v;
  }
  return (hi + BigInt(lo)).toString() + '\n' + count + '\n';
}

function scanSparse(buf) {
  // latin1 keeps bytes 0-255 as code points 0-255, so [0-9] matches
  // exactly the ten digit bytes and nothing else.
  const s = buf.toString('latin1');
  let count = 0, lo = 0, hi = 0n;
  for (const m of s.matchAll(/[0-9]+/g)) {
    count++;
    const v = +m[0];
    if (v > CAP) hi += BigInt(v);
    else {
      lo += v;
      if (lo > CAP) { hi += BigInt(lo); lo = 0; }
    }
  }
  return (hi + BigInt(lo)).toString() + '\n' + count + '\n';
}

function solve(buf) {
  // Regex wins on sparse text, the byte loop wins on dense digits.
  // Sample three windows so one unrepresentative stretch cannot
  // pick the catastrophic path for the whole file.
  const n = buf.length;
  if (n < 65536) return scanBytes(buf);
  let digits = 0, sampled = 0;
  for (const start of [0, (n >> 1) - 2048, n - 4096]) {
    for (let i = start; i < start + 4096; i++) {
      const c = buf[i] - 48;
      if (c >= 0 && c <= 9) digits++;
    }
    sampled += 4096;
  }
  return digits / sampled < 0.08 ? scanSparse(buf) : scanBytes(buf);
}

const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), solve(buf));
