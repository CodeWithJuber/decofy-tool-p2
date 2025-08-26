'use client'
import { useState } from 'react'

export default function CopyButton({ getText }: { getText: () => string }) {
  const [ok, setOk] = useState(false)
  return (
    <button
      className="btn"
      onClick={async () => {
        const text = getText()
        await navigator.clipboard.writeText(text)
        setOk(true)
        setTimeout(()=>setOk(false), 1200)
      }}
      aria-live="polite"
    >
      {ok ? '✅ Copied' : 'Copy'}
    </button>
  )
}
