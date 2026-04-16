import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'My Blog' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-white text-gray-900">
        <header className="border-b border-gray-200">
          <nav className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold tracking-tight hover:text-gray-600">
              My Blog
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              <Link to="/" className="hover:text-gray-600 [&.active]:text-blue-600">
                Postingan
              </Link>
              <Link to="/about" className="hover:text-gray-600 [&.active]:text-blue-600">
                Tentang
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <Scripts />
      </body>
    </html>
  )
}
