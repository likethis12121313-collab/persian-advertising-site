
import { Link } from '@tanstack/react-router'

export function AdBanner({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="معرفی و تبلیغ کسب‌وکار"
      className={`overflow-hidden rounded-2xl border-2 border-dashed border-amber-300 bg-gradient-to-l from-amber-50 to-orange-50 ${
        compact ? 'p-4' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold text-amber-700">
            ✦ فرصت معرفی کسب‌وکار شما
          </p>

          <p
            className={`font-extrabold text-stone-900 ${
              compact ? 'mt-1 text-lg' : 'mt-2 text-xl sm:text-2xl'
            }`}
          >
            محصولات و خدمات خود را در Smart Market معرفی کنید
          </p>

          {!compact && (
            <p className="mt-2 text-sm leading-7 text-stone-600">
              اگر صاحب کسب‌وکار هستید، می‌توانید برای معرفی محصولات و خدمات
              خود با ما همکاری کنید. برای اطلاع از شرایط همکاری با ما تماس بگیرید.
            </p>
          )}
        </div>

        <Link
          to="/advertise"
          className="action shrink-0 !bg-amber-500 !text-stone-950 hover:!bg-amber-400"
        >
          اطلاعات همکاری
        </Link>
      </div>
    </aside>
  )
}
