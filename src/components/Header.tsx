"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ikonik-border bg-ikonik-black/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <svg viewBox="0 0 100 100" className="h-8 w-8">
                <path
                  d="M50 5 L85 50 L50 95 L15 50 Z"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="6"
                />
                <path d="M50 20 L50 80" stroke="#DC2626" strokeWidth="5" />
                <path d="M35 50 L50 25 L65 50" fill="#DC2626" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              İKONİK
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="text-sm font-medium text-ikonik-muted transition-colors hover:text-white"
            >
              Marketler
            </Link>
            <Link
              href="/portfolio"
              className="text-sm font-medium text-ikonik-muted transition-colors hover:text-white"
            >
              Portföy
            </Link>
            <Link
              href="/category/siyaset"
              className="text-sm font-medium text-ikonik-muted transition-colors hover:text-white"
            >
              Siyaset
            </Link>
            <Link
              href="/category/kripto"
              className="text-sm font-medium text-ikonik-muted transition-colors hover:text-white"
            >
              Kripto
            </Link>
            <Link
              href="/category/spor"
              className="text-sm font-medium text-ikonik-muted transition-colors hover:text-white"
            >
              Spor
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {searchOpen ? (
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Market ara..."
                autoFocus
                onBlur={() => setSearchOpen(false)}
                className="h-9 w-64 rounded-lg border border-ikonik-border bg-ikonik-dark px-3 pl-9 text-sm text-white placeholder-ikonik-muted outline-none focus:border-ikonik-red"
              />
              <svg
                className="absolute left-2.5 top-2.5 h-4 w-4 text-ikonik-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden rounded-lg p-2 text-ikonik-muted transition-colors hover:bg-ikonik-card hover:text-white sm:block"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          )}

          <button className="hidden rounded-lg bg-ikonik-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ikonik-red-dark sm:block">
            Giriş Yap
          </button>
          <button className="hidden rounded-lg border border-ikonik-red px-4 py-2 text-sm font-semibold text-ikonik-red transition-colors hover:bg-ikonik-red hover:text-white sm:block">
            Kayıt Ol
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-ikonik-muted transition-colors hover:bg-ikonik-card hover:text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-ikonik-border bg-ikonik-black px-4 py-4 md:hidden">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Market ara..."
              className="h-10 w-full rounded-lg border border-ikonik-border bg-ikonik-dark px-3 text-sm text-white placeholder-ikonik-muted outline-none focus:border-ikonik-red"
            />
          </div>
          <nav className="flex flex-col gap-3">
            <Link href="/" className="text-sm font-medium text-ikonik-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Marketler</Link>
            <Link href="/portfolio" className="text-sm font-medium text-ikonik-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Portföy</Link>
            <Link href="/category/siyaset" className="text-sm font-medium text-ikonik-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Siyaset</Link>
            <Link href="/category/kripto" className="text-sm font-medium text-ikonik-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Kripto</Link>
            <Link href="/category/spor" className="text-sm font-medium text-ikonik-muted hover:text-white" onClick={() => setMobileMenuOpen(false)}>Spor</Link>
          </nav>
          <div className="mt-4 flex gap-3">
            <button className="flex-1 rounded-lg bg-ikonik-red py-2.5 text-sm font-semibold text-white">Giriş Yap</button>
            <button className="flex-1 rounded-lg border border-ikonik-red py-2.5 text-sm font-semibold text-ikonik-red">Kayıt Ol</button>
          </div>
        </div>
      )}
    </header>
  );
}
