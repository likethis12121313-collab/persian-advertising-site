import { Link } from '@tanstack/react-router'
import services from '../data/services'
import { ContactForm } from './ContactForm'

export function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-teal-700">خدمات تبلیغات</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
        هر چیزی که برای دیده‌شدن و فروش لازم دارید
      </h1>
      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        هر خدمت با قرارداد ماهانه، گزارش هفتگی شفاف و کارشناس اختصاصی ارائه می‌شود. اگر نمی‌دانید کدام برای شما مناسب است، از مشاوره رایگان شروع کنید.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.id} id={service.id} className="card scroll-mt-24">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-700 text-2xl text-white">
                {service.icon}
              </span>
              <div>
                <h2 className="text-xl font-extrabold">{service.title}</h2>
                <p className="mt-1 text-xs font-bold text-amber-700">{service.priceHint}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-8 text-stone-600">{service.description}</p>
            <ul className="mt-4 space-y-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="action mt-6 w-full text-center sm:w-auto">
              درخواست این خدمت
            </Link>
          </article>
        ))}
      </div>

      <section aria-labelledby="process-heading" className="mt-14">
        <h2 id="process-heading" className="section-title">مسیر همکاری در ۴ قدم</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['۱. مشاوره رایگان', 'وضعیت فعلی و هدفتان را بررسی می‌کنیم.'],
            ['۲. پیشنهاد و قرارداد', 'برنامه و بودجه شفاف، با قرارداد ماهانه.'],
            ['۳. اجرا و بهینه‌سازی', 'کمپین بالا می‌رود و هر هفته بهینه می‌شود.'],
            ['۴. گزارش و رشد', 'گزارش ساده هفتگی و تصمیم برای قدم بعد.'],
          ].map(([title, desc]) => (
            <li key={title} className="card">
              <p className="font-bold">{title}</p>
              <p className="mt-1 text-sm leading-7 text-stone-600">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="section-title">کدام خدمت برای شماست؟</h2>
          <p className="section-sub">یک خط درباره کسب‌وکارتان بنویسید؛ خودمان بهترین مسیر را پیشنهاد می‌دهیم.</p>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}
