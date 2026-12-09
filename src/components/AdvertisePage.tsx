import adSlots from '../data/adSlots'
import { site } from '../data/site'
import { ContactForm } from './ContactForm'

export function AdvertisePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-amber-700">✦ فضای تبلیغات</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
        جایگاه تبلیغ خود را در نگارین رزرو کنید
      </h1>
      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        مخاطبان ما صاحبان کسب‌وکار و علاقه‌مندان به بازاریابی‌اند؛ دقیقاً کسانی که به خدمات شما نیاز دارند. هر سه جایگاه با گزارش بازدید ماهانه و امکان تمدید ارائه می‌شود.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {adSlots.map((slot) => (
          <article key={slot.id} className="card flex flex-col">
            <div className="rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 p-6 text-center">
              <p className="text-xs font-bold text-amber-700">پیش‌نمایش جایگاه</p>
              <p className="mt-2 text-2xl font-extrabold text-stone-400">{slot.size}</p>
              <p className="mt-1 text-xs text-stone-500">{slot.placement}</p>
            </div>
            <h2 className="mt-4 text-lg font-extrabold">{slot.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-7 text-stone-600">{slot.description}</p>
            <p className="mt-3 font-extrabold text-teal-700">{slot.price}</p>
          </article>
        ))}
      </div>

      <section aria-labelledby="ad-rules" className="card mt-8">
        <h2 id="ad-rules" className="mb-3 text-lg font-extrabold">قوانین ساده پذیرش تبلیغ</h2>
        <ul className="grid gap-2 text-sm leading-7 text-stone-600 sm:grid-cols-2">
          <li>✓ محتوای تبلیغ باید با قوانین جمهوری اسلامی ایران سازگار باشد.</li>
          <li>✓ بنر نهایی را طراح ما رایگان با هویت شما هماهنگ می‌کند.</li>
          <li>✓ گزارش بازدید و کلیک آخر هر ماه ارسال می‌شود.</li>
          <li>✓ امکان رزرو یک‌ماهه تستی قبل از قرارداد بلندمدت هست.</li>
        </ul>
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="section-title">فرم رزرو جایگاه</h2>
          <p className="section-sub">
            در فیلد «موضوع درخواست» گزینه «رزرو جایگاه تبلیغ در سایت» را انتخاب کنید. تلفن {site.phone} هم پاسخ‌گوی شماست.
          </p>
        </div>
        <div className="lg:col-span-3">
          <ContactForm defaultTopic="رزرو جایگاه تبلیغ" />
        </div>
      </div>
    </main>
  )
}
