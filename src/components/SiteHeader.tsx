
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { navLinks, site } from '../data/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-teal-600 to-amber-500 text-sm font-extrabold text-white">
            SM
          </span>

          <span className="leading-6">
            <span className="block text-lg font-extrabold">
              Smart Market
            </span>
            <span className="block text-xs text-stone-500">
              بازار هوشمند خرید و خدمات
            </span>
          </span>
        </Link>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              activeProps={{
                className:
                  'rounded-lg px-3 py-2 text-sm font-bold text-teal-700 bg-teal-50',
              }}
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/contact"
            className="action mr-2 !px-5 !py-2 text-sm"
          >
            تماس با ما
          </Link>
        </nav>

        <button
          type="button"
          className="action-secondary !px-4 !py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-label={open ? 'بستن منو' : 'باز کردن منو'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕ بستن' : '☰ منو'}
        </button>
      </div>

      {open && (
        <nav
          aria-label="ناوبری موبایل"
          className="border-t border-stone-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg px-3 py-2.5 font-medium text-stone-800 hover:bg-stone-100"
                activeProps={{
                  className:
                    'rounded-lg px-3 py-2.5 font-bold text-teal-700 bg-teal-50',
                }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/contact"
              className="action mt-2 text-center"
              onClick={() => setOpen(false)}
            >
              تماس با ما
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

