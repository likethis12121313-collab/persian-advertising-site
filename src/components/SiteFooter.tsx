
import { Link } from '@tanstack/react-router'
import { navLinks, site } from '../data/site'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-stone-950 text-stone-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="mb-3 text-xl font-extrabold text-white">
            Smart Market | بازار هوشمند
          </p>

          <p className="text-sm leading-7 text-stone-400">
            {site.description}
          </p>
        </div>

        <nav aria-label="دسترسی سریع">
          <p className="mb-3 font-bold text-white">
            دسترسی سریع
          </p>

          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-stone-300 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-bold text-white">
            ارتباط با ما
          </p>

          <ul className="space-y-2 text-sm text-stone-300">
            <li>تلفن: {site.phone}</li>
            <li>ایمیل: {site.email}</li>
            <li>{site.address}</li>
            <li>{site.workingHours}</li>
          </ul>

          <Link
            to="/contact"
            className="action mt-4 !bg-amber-500 !text-stone-950 hover:!bg-amber-400"
          >
            تماس با ما
          </Link>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-stone-500 sm:px-6">
          © ۱۴۰۵ {site.fullName} — تمامی حقوق محفوظ است.
          محتوای این سایت برای معرفی محصولات، خدمات و اطلاعات کاربردی ارائه می‌شود.
        </p>
      </div>
    </footer>
  )
}
