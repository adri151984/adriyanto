# My Blog

Blog sederhana yang dibangun dengan TanStack Start dan di-deploy di Netlify. Tersedia dua halaman utama: daftar postingan dan halaman tentang.

## Teknologi

- **TanStack Start** — framework full-stack berbasis React dengan file-based routing
- **React 19** — library UI
- **TypeScript** — strict mode
- **Tailwind CSS 4** — utility-first styling
- **Content Collections** — manajemen konten Markdown yang type-safe
- **Netlify** — hosting dan deployment

## Cara Menjalankan Secara Lokal

```bash
# Install dependensi
npm install

# Jalankan dev server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Struktur Konten

Postingan blog disimpan di `content/posts/` dalam format Markdown dengan frontmatter:

```markdown
---
date: 2025-04-15
title: "Judul Postingan"
summary: "Ringkasan singkat."
categories:
  - Kategori
image: placeholder.png
---

Konten postingan di sini...
```

## Halaman

- `/` — Daftar semua postingan
- `/about` — Halaman tentang
- `/posts/:slug` — Detail postingan
