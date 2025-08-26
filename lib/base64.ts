function toUrlSafe(b64: string) {
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/,'')
}
function fromUrlSafe(b64: string) {
  let s = b64.replace(/-/g, '+').replace(/_/g, '/')
  // pad
  const pad = s.length % 4
  if (pad) s += '='.repeat(4 - pad)
  return s
}

export function encodeBase64Utf8(input: string, urlSafe = false, wrap = false) {
  const enc = new TextEncoder()
  const bytes = enc.encode(input)
  let bin = ''
  for (let i=0;i<bytes.length;i++) bin += String.fromCharCode(bytes[i])
  let b64 = btoa(bin)
  if (urlSafe) b64 = toUrlSafe(b64)
  if (wrap) {
    b64 = b64.replace(/.{1,76}/g, (m) => m + '\n').trim()
  }
  return b64
}

export function decodeBase64Utf8(b64: string, urlSafe = false) {
  try {
    if (urlSafe) b64 = fromUrlSafe(b64)
    const bin = atob(b64)
    const bytes = new Uint8Array(bin.length)
    for (let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i)
    const dec = new TextDecoder()
    return dec.decode(bytes)
  } catch (e:any) {
    throw new Error('Invalid Base64 input')
  }
}

export async function fileToBase64(file: File, urlSafe=false) {
  const buf = await file.arrayBuffer()
  const bytes = new Uint8Array(buf)
  let bin = ''
  for (let i=0;i<bytes.length;i++) bin += String.fromCharCode(bytes[i])
  let b64 = btoa(bin)
  if (urlSafe) {
    b64 = b64.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
  }
  const mime = file.type || 'application/octet-stream'
  return { dataUrl: `data:${mime};base64,${b64}`, base64: b64 }
}
