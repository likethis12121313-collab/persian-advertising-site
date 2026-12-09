import { Link } from '@tanstack/react-router'

export function AdBanner({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="جایگاه تبلیغات"
      className={`overflow-hidden rounded-2xl border-2 border-dashed border-amber-300 bg-gradient-to-l from-amber-50 to-orange-50 ${compact ? 'p-4' : 'p-6 sm:p-8'}`}
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold text-amber-700">✦ فضای تبلیغات شما اینجاست</p>
          <p className={`font-extrabold text-stone-900 ${compact ? 'mt-1 text-lg' : 'mt-2 text-xl sm:text-2xl'}`}>
            کسب‌وکارتان را جلوی چشم هزاران مخاطب بگذارید
          </p>
          {!compact && (
            <p className="mt-2 text-sm leading-7 text-stone-600">
              بنر هدر، باکس سایدبار و تبلیغ همسان؛ از ماهانه ۵ میلیون تومان. همین امروز جایگاه خود را رزرو کنید.
            </p>
          )}
        </div>
        <Link to="/advertise" className="action shrink-0 !bg-amber-500 !text-stone-950 hover:!bg-amber-400">
          مشاهده تعرفه‌ها
        </Link>
      </div>
    </aside>
  )
}
