
import { Link } from '@tanstack/react-router'
import services from '../data/services'
import { ContactForm } from './ContactForm'

export function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-teal-700">
        خدمات Smart Market
      </p>

      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
        راهکارهای هوشمند برای خرید و معرفی کسب‌وکارها
      </h1>

      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        در Smart Market تلاش می‌کنیم محصولات، خدمات و اطلاعات کاربردی را
        در یک فضای ساده و قابل دسترس به شما معرفی کنیم.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="card scroll-mt-24"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-700 text-2xl text-white">
                {service.icon}
              </span>

              <div>
                <h2 className="text-xl font-extrabold">
                  {service.title}
                </h2>
                <p className="mt-1 text-xs font-bold text-amber-700">
                  {service.priceHint}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-8 text-stone-600">
              {service.description}
            </p>

            <ul className="mt-4 space-y-2">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="action mt-6 w-full text-center sm:w-auto"
            >
              اطلاعات بیشتر و ارتباط با ما
            </Link>
          </article>
        ))}
      </div>

      <section aria-labelledby="process-heading" className="mt-14">
        <h2 id="process-heading" className="section-title">
          چرا Smart Market؟
        </h2>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['۱. دسترسی آسان', 'پیدا کردن اطلاعات و خدمات در یک فضای ساده.'],
            ['۲. معرفی محصولات', 'آشنایی با محصولات و خدمات کسب‌وکارها.'],
            ['۳. انتخاب آگاهانه', 'کمک به مقایسه و انتخاب بهتر.'],
            ['۴. ارتباط آسان', 'راه ارتباطی برای پرسش و همکاری.'],
          ].map(([title, desc]) => (
            <li key={title} className="card">
              <p className="font-bold">{title}</p>
              <p className="mt-1 text-sm leading-7 text-stone-600">
                {desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="section-title">
            با ما در ارتباط باشید
          </h2>
          <p className="section-sub">
            اگر پرسشی دارید یا می‌خواهید محصولات و خدمات خود را معرفی کنید،
            پیام خود را برای ما ارسال کنید.
          </p>
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}
