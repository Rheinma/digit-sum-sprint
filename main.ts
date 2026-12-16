import fs from 'node:fs';

// Sum and count every maximal run of ASCII digits in /input/<id>.in,
// writing the exact total then the count to /output/<id>.out.
// Each run is below 2^53, so a run's value is exact in a Number.
//
// Scanner: two tight inner loops over the raw bytes (skip non-digits,
// then parse a run), with an unsigned digit test. A run that starts
// with zeros skips them four bytes at a time (a whole word of '0000'),
// so million-digit zero runs cost a word compare per four bytes; the
// value of such a run is whatever digits follow the zeros.
//
// Accumulator: runs add into `lo`, a Number kept at or below 2^53 so
// every addition is exact. When the next run would pass 2^53, `lo`
// folds into the pair (hi, err) with Knuth's two-sum, which captures
// the rounding error exactly in `err`; err itself is renormalized the
// same way if it ever grows past 4.5e15. BigInt appears only once, at
// the end, so totals past 2^53 stay exact without paying a BigInt
// conversion per large run.
function solve(buf) {
  let count = 0, lo = 0, hi = 0, err = 0;
  const n = buf.length;
  let i = 0;
  const off = buf.byteOffset, wbase = off % 4;
  const words = new Uint32Array(buf.buffer, off - wbase, Math.floor((wbase + n) / 4));
  while (i < n) {
    let c = buf[i] - 48;
    while ((c >>> 0) > 9) {
      if (++i >= n) return finish(hi, err, lo, count);
      c = buf[i] - 48;
    }
    if (c === 0) {
      while (i + 4 <= n && ((i + wbase) & 3) === 0 && words[(i + wbase) >> 2] === 0x30303030) i += 4;
      while (i < n && buf[i] === 48) i++;
      if (i >= n) { count++; break; }
      c = buf[i] - 48;
      if ((c >>> 0) > 9) { count++; continue; }
    }
    let v = c;
    while (++i < n) {
      c = buf[i] - 48;
      if ((c >>> 0) > 9) break;
      v = v * 10 + c;
    }
    count++;
    if (lo > 9007199254740992 - v) {
      const s = hi + lo, bb = s - hi;
      err += (hi - (s - bb)) + (lo - bb);
      hi = s;
      lo = v;
      if (err > 4.5e15 || err < -4.5e15) {
        const s2 = hi + err, bb2 = s2 - hi;
        err = (hi - (s2 - bb2)) + (err - bb2);
        hi = s2;
      }
    } else {
      lo += v;
    }
  }
  return finish(hi, err, lo, count);
}

function finish(hi, err, lo, count) {
  // hi, err and lo are integer-valued doubles, so BigInt() is exact.
  return (BigInt(hi) + BigInt(err) + BigInt(lo)).toString() + '\n' + count + '\n';
}

const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), solve(buf));
