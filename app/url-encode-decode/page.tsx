'use client'
import ToolShell from '@/components/ToolShell'
import { ToolConfig } from '@/types/tool'

function rfc3986Encode(str: string) {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())
}
function rfc3986Decode(str: string) {
  try { return decodeURIComponent(str) } catch { throw new Error('Invalid percent-encoded input') }
}

const config: ToolConfig = {
  id: 'url',
  title: 'URL Encode / Decode',
  description: 'RFC 3986 compliant percent-encoding',
  hasDirection: true,
  transform: (input, dir) => dir === 'encode' ? rfc3986Encode(input) : rfc3986Decode(input)
}

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">URL Encode / Decode</h1>
      <p className="opacity-80">Encode or decode URL strings and query parameters. RFC 3986 compliant.</p>
      <ToolShell config={config} initialDirection="encode" sampleInput={"https://example.com?q=hello world&lang=en"} />
      <section className="prose">
        <h2>What is URL encoding?</h2>
        <p>URL encoding replaces unsafe ASCII characters with a "%" followed by two hexadecimal digits.</p>
      </section>
    </div>
  )
}
