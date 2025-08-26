# Decofy — Fast, Private Encode/Decode Tools (Next.js 14)

All-in-browser utilities for developers and students: **Base64**, **URL**, **Hex ⇄ Text**, **Binary ⇄ Text**, **ROT/Caesar** (with more on the roadmap).  
**Zero uploads. Zero tracking by default.** Works entirely in your browser.

> ✅ Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **next-themes**.

---

## ✨ Features

- **Client-side only** — inputs never leave your device.
- **Single-purpose pages**: one tool per URL for strong SEO.
- **Shared toolbar**: Encode/Decode toggle (where applicable), Sample, Clear, Copy, Download.
- **Dark/Light theme** with `next-themes`, persisted via `prefers-color-scheme`.
- **A11y first**: labeled controls, focus states, ARIA, keyboard shortcuts.
- **SEO baked in**: Metadata per tool, JSON-LD, `sitemap.xml`, `robots.txt`.

### Included Tools (MVP)
- Base64 Encoder/Decoder (text + **file → Base64**)
- URL Encode/Decode (RFC 3986)
- Hex ⇄ Text (UTF-8 aware, grouping, uppercase, `0x` prefix)
- Binary ⇄ Text (8-bit, grouping)
- ROT/Caesar (0–25 shift, ROT13 preset)

### Roadmap (Phase 2)
- JWT viewer, AES-GCM encrypt/decrypt, QR (encode/decode), Gzip/Deflate
- Hashing (MD5/SHA-1/SHA-256), Base32/58/85, Morse
- JSON/CSV minify/pretty/validate, UTM builder, slugify
- PWA offline mode & i18n (Hindi/Arabic)

---

## 🧱 Tech Stack

- **Next.js** 14.2.x (App Router)
- **React** 18
- **TypeScript**
- **Tailwind CSS**
- **next-themes** for theme switching

---

## 🚀 Getting Started

### Prerequisites
- **Node.js ≥ 18.17**
- **npm** or **pnpm** (examples use npm)

### Install & Run

```bash
npm install
npm run dev
# open http://localhost:3000
