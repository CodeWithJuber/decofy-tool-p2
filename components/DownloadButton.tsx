'use client'
export default function DownloadButton({ filename, getText, mime = "text/plain" }:
  { filename: string, getText: () => string, mime?: string }) {
  return (
    <button
      className="btn"
      onClick={() => {
        const blob = new Blob([getText()], { type: mime })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = filename
        document.body.appendChild(a)
        a.click()
        a.remove()
        URL.revokeObjectURL(url)
      }}
    >
      Download
    </button>
  )
}
