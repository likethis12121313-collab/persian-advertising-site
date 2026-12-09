import { Link } from '@tanstack/react-router'
import services from '../data/services'
import articles from '../data/articles'
import adSlots from '../data/adSlots'
import { site, stats } from '../data/site'
import { ContactForm } from './ContactForm'
import { AdBanner } from './AdBanner'

export function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-bl from-teal-900 via-stone-950 to-stone-950"
        />
        <div
          aria-hidden
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal-600/30 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-medium text-amber-300">
            ✦ آژانس تبلیغات و بازاریابی آنلاین
          </p>
          <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.6] sm:text-5xl sm:leading-[1.6]">
            تبلیغاتی که فقط دیده نمی‌شود؛ <span className="text-amber-400">مشتری می‌سازد</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-stone-300 sm:text-lg sm:leading-9">
            {site.description} از گوگل و اینستاگرام تا سئو و تیزر تبلیغاتی؛ یک تیم کنار شماست تا بودجه تبلیغات به فروش واقعی تبدیل شود.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="action text-center">
              دریافت مشاوره رایگان
            </Link>
            <Link
              to="/services"
              className="action-secondary text-center !border-white/20 !bg-white/10 !text-white hover:!bg-white/20"
            >
              مشاهده خدمات تبلیغات
            </Link>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/5 p-4 backdrop-blur">
                <dt className="order-2 mt-1 text-xs text-stone-400">{stat.label}</dt>
                <dd className="text-2xl font-extrabold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* Services */}
        <section aria-labelledby="services-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="services-heading" className="section-title">
                خدمات تبلیغات ما
              </h2>
              <p className="section-sub max-w-2xl">
                شش خدمت اصلی برای رشد؛ از استراتژی تا اجرا و گزارش شفاف. روی هر کارت بزنید تا جزئیات را ببینید.
              </p>
            </div>
            <Link to="/services" className="mb-8 text-sm font-bold text-teal-700 underline">
              مشاهده همه خدمات ←
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <Link key={service.id} to="/services" hash={service.id} className="card group">
                <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-2xl text-teal-700">
                  {service.icon}
                </span>
                <h3 className="mb-2 text-lg font-bold group-hover:text-teal-700">{service.title}</h3>
                <p className="line-clamp-3 text-sm leading-7 text-stone-600">{service.description}</p>
                <span className="mt-3 block text-xs font-bold text-amber-700">{service.priceHint}</span>
              </Link>
            ))}
          </div>
        </section>

        <AdBanner />

        {/* Why us */}
        <section aria-labelledby="why-heading" className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 id="why-heading" className="section-title">
              چرا نگارین؟
            </h2>
            <p className="section-sub">
              ما فقط مجری تبلیغ نیستیم؛ شریک رشد شما هستیم. ساده، شفاف و پاسخ‌گو.
            </p>
            <ul className="space-y-4">
              {[
                ['گزارش شفاف هفتگی', 'دسترسی مشاهده به پنل‌ها و گزارش به زبان ساده؛ بدون عددسازی.'],
                ['قرارداد منعطف ماهانه', 'بدون lock-in یک‌ساله؛ اگر راضی نبودید، ماه بعد تمدید نکنید.'],
                ['تیم فارسی‌زبان و پاسخ‌گو', 'کارشناس اختصاصی، پاسخ در کمتر از ۴ ساعت کاری.'],
                ['تمرکز بر فروش، نه فقط کلیک', 'هر کمپین با هدف نرخ تبدیل و هزینه به‌ازای مشتری سنجیده می‌شود.'],
              ].map(([title, desc]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-100 text-sm font-bold text-teal-700">
                    ✓
                  </span>
                  <div>
                    <p className="font-bold">{title}</p>
                    <p className="text-sm leading-7 text-stone-600">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="card !bg-stone-950 !text-white">
            <p className="mb-2 text-sm text-amber-300">نظر یکی از مشتریان</p>
            <blockquote className="text-lg font-medium leading-9">
              «قبلاً ماهی ۲۰ میلیون در اینستاگرام خرج می‌کردیم بدون اینکه بدانیم چه شد. نگارین ساختار کمپین را عوض کرد و در سه ماه، هزینه به‌ازای هر مشتری‌مان نصف شد.»
            </blockquote>
            <p className="mt-4 text-sm text-stone-400">— مدیر فروشگاه اینترنتی مد و لباس، تهران</p>
            <div className="mt-6 rounded-xl bg-white/5 p-4 text-sm leading-7 text-stone-300">
              جایگاه‌های تبلیغاتی سایت ما هم آماده است؛ {adSlots.length} جایگاه فعال با بازدید روزانه بالا. <Link to="/advertise" className="font-bold text-amber-300 underline">رزرو جایگاه ←</Link>
            </div>
          </div>
        </section>

        {/* Articles */}
        <section aria-labelledby="articles-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="articles-heading" className="section-title">
                تازه‌ترین مقالات آموزشی
              </h2>
              <p className="section-sub">یاد بگیرید بودجه تبلیغات را هدر ندهید؛ به زبان ساده و کاربردی.</p>
            </div>
            <Link to="/articles" className="mb-8 text-sm font-bold text-teal-700 underline">
              همه مقالات ←
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <Link key={article.slug} to="/articles/$slug" params={{ slug: article.slug }} className="card group flex flex-col">
                <p className="mb-2 text-xs font-bold text-teal-700">{article.category} • {article.readingTime}</p>
                <h3 className="mb-2 font-bold leading-8 group-hover:text-teal-700">{article.title}</h3>
                <p className="line-clamp-3 flex-1 text-sm leading-7 text-stone-600">{article.excerpt}</p>
                <span className="mt-4 text-sm font-bold text-stone-800">خواندن مقاله ←</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact-heading" className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 id="contact-heading" className="section-title">
              بیایید حرف بزنیم
            </h2>
            <p className="section-sub">
              جلسه اول مشاوره رایگان و بدون تعهد است. وضعیت فعلی تبلیغاتتان را بررسی می‌کنیم و می‌گوییم چه کاری ارزش خرج کردن دارد و چه کاری نه.
            </p>
            <ul className="card space-y-3 text-sm">
              <li>📞 تلفن: <b>{site.phone}</b></li>
              <li>✉️ ایمیل: <b>{site.email}</b></li>
              <li>📍 {site.address}</li>
              <li>🕘 {site.workingHours}</li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </section>
      </div>
    </main>
  )
}
