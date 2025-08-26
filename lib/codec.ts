// lib/codec.ts (new)
export function textToHex(
  input: string,
  uppercase = true,
  group = 2,
  prefix = false
) {
  const bytes = new TextEncoder().encode(input);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'));
  const h = uppercase ? hex.map((h) => h.toUpperCase()) : hex;
  let out = h.join('');
  if (group > 0) out = out.match(new RegExp(`.{1,${group}}`, 'g'))!.join(' ');
  if (prefix)
    out = out
      .split(' ')
      .map((x) => (x ? '0x' + x : x))
      .join(' ');
  return out.trim();
}

export function hexToText(input: string) {
  const clean = input.replace(/0x/gi, '').replace(/\s+/g, '');
  if (clean.length % 2 !== 0 || /[^0-9a-f]/i.test(clean))
    throw new Error('Invalid hex input');
  const bytes = clean.match(/.{2}/g)!.map((h) => parseInt(h, 16));
  return new TextDecoder().decode(new Uint8Array(bytes));
}

export function textToBinary(input: string, groupBits = 8) {
  const bytes = new TextEncoder().encode(input);
  const bits = Array.from(bytes, (b) => b.toString(2).padStart(8, '0')).join(
    ''
  );
  if (groupBits <= 0) return bits;
  return bits
    .match(new RegExp(`.{1,${groupBits}}`, 'g'))!
    .join(' ')
    .trim();
}

export function binaryToText(input: string) {
  const clean = input.replace(/\s+/g, '');
  if (/[^01]/.test(clean) || clean.length % 8 !== 0)
    throw new Error('Invalid binary input (needs 8-bit groups)');
  const bytes = clean.match(/.{8}/g)!.map((b) => parseInt(b, 2));
  return new TextDecoder().decode(new Uint8Array(bytes));
}

export function caesarShift(input: string, shift: number) {
  const mod = (n: number, m: number) => ((n % m) + m) % m;
  return input.replace(/[A-Za-z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    const code = ch.charCodeAt(0) - base;
    return String.fromCharCode(base + mod(code + shift, 26));
  });
}
