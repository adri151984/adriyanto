import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Tentang</h1>
      <div className="prose max-w-none text-gray-700 space-y-4">
        <p>
          Selamat datang di blog saya! Ini adalah tempat saya berbagi tulisan, pikiran, dan
          pengalaman sehari-hari.
        </p>
        <p>
          Blog ini dibuat dengan teknologi modern: TanStack Start, React 19, dan Tailwind CSS,
          serta di-deploy di Netlify. Konten dikelola menggunakan Content Collections yang
          memungkinkan penulisan postingan dalam format Markdown yang sederhana.
        </p>
        <p>
          Jika ada pertanyaan atau ingin berkolaborasi, jangan ragu untuk menghubungi saya.
          Terima kasih sudah berkunjung!
        </p>
      </div>
    </div>
  )
}
