
import adSlots from '../data/adSlots'
import { site } from '../data/site'
import { ContactForm } from './ContactForm'

export function AdvertisePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-amber-700">
        ✦ همکاری با Smart Market
      </p>

      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
        کسب‌وکار خود را در Smart Market معرفی کنید
      </h1>

      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        اگر صاحب کسب‌وکار هستید، می‌توانید محصولات و خدمات خود را
        از طریق جایگاه‌های معرفی و تبلیغات Smart Market به مخاطبان
        بیشتری معرفی کنید. برای دریافت اطلاعات و شرایط همکاری
        درخواست خود را ثبت کنید.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {adSlots.map((slot) => (
          <article key={slot.id} className="card flex flex-col">
            <div className="rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 p-6 text-center">
              <p className="text-xs font-bold text-amber-700">
                پیش‌نمایش جایگاه
              </p>

              <p className="mt-2 text-2xl font-extrabold text-stone-400">
                {slot.size}
              </p>

              <p className="mt-1 text-xs text-stone-500">
                {slot.placement}
              </p>
            </div>

            <h2 className="mt-4 text-lg font-extrabold">
              {slot.name}
            </h2>

            <p className="mt-2 flex-1 text-sm leading-7 text-stone-600">
              {slot.description}
            </p>

            <p className="mt-3 font-extrabold text-teal-700">
              {slot.price}
            </p>
          </article>
        ))}
      </div>

      <section aria-labelledby="ad-rules" className="card mt-8">
        <h2 id="ad-rules" className="mb-3 text-lg font-extrabold">
          شرایط همکاری
        </h2>

        <ul className="grid gap-2 text-sm leading-7 text-stone-600 sm:grid-cols-2">
          <li>✓ اطلاعات و محتوای معرفی باید دقیق و صحیح باشند.</li>
          <li>✓ تصاویر و بنرها باید کیفیت مناسب داشته باشند.</li>
          <li>✓ شرایط و هزینه همکاری پیش از ثبت نهایی اعلام می‌شود.</li>
          <li>✓ امکان هماهنگی برای معرفی محصولات و خدمات وجود دارد.</li>
        </ul>
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="section-title">
            درخواست همکاری
          </h2>

          <p className="section-sub">
            برای دریافت اطلاعات بیشتر، فرم زیر را تکمیل کنید.
            همچنین می‌توانید از طریق شماره {site.phone} با ما
            ارتباط بگیرید.
          </p>
        </div>

        <div className="lg:col-span-3">
          <ContactForm defaultTopic="رزرو جایگاه تبلیغ" />
        </div>
      </div>
    </main>
  )
}
