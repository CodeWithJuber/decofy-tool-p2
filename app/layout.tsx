import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"
import ThemeToggle from "@/components/ThemeToggle"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Decofy — Encode/Decode tools (Fast & Private)",
  description: "All-in-browser Base64, URL, Hex/Binary, JWT viewer, AES, QR, and Gzip tools. No uploads. No tracking.",
  metadataBase: new URL("https://example.com"),
  alternates: { canonical: "/" }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <header className="border-b border-slate-200 dark:border-slate-800">
            <div className="container py-3 flex items-center justify-between gap-3">
              <Link href="/" className="font-semibold">Decofy</Link>
              <nav className="flex items-center gap-3">
                <Link href="/base64" className="btn">Base64</Link>
                <Link href="/url-encode-decode" className="btn">URL</Link>
                <ThemeToggle />
              </nav>
            </div>
          </header>
          <main className="container py-6">
            {children}
          </main>
          <footer className="border-t border-slate-200 dark:border-slate-800">
            <div className="container py-6 text-sm opacity-80 flex flex-wrap gap-4">
              <span>© {new Date().getFullYear()} Decofy</span>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
