"use client";

import "./globals.css";

const WA = "https://wa.me/62819888840?text=Halo%20Arif!%20Saya%20lihat%20portofolio%20project-mu.";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Project Portofolio — Arif Y</title>
        <meta name="description" content="Portofolio project Arif Y — dari landing page UKM sampai tools data extraction." />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>"
        />
      </head>
      <body className="min-h-screen bg-stone-950 text-stone-300 antialiased">
        {/* ─── NAV ─── */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/90 backdrop-blur border-b border-stone-800 h-[64px]">
          <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 font-bold text-white">
              <span>🚀</span>
              <span>Project Portofolio <span className="text-sm font-normal text-stone-500 hidden sm:inline">— Arif Y</span></span>
            </a>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold text-white bg-wa hover:bg-green-600 rounded-full transition-colors"
            >
              💬 Kontak
            </a>
          </div>
        </nav>

        <main className="pt-[64px]">{children}</main>

        {/* ─── FOOTER ─── */}
        <footer className="border-t border-stone-800 py-10">
          <div className="max-w-6xl mx-auto px-5 text-center text-sm text-stone-500">
            <p className="mb-1">🚀 Project Portofolio — Arif Y</p>
            <p>© {new Date().getFullYear()} — Dibangun dengan Next.js + Tailwind ☁️ Cloudflare Pages</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
