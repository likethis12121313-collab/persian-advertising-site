
import { site } from '../data/site'
import { ContactForm } from './ContactForm'

export function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-teal-700">
        تماس با Smart Market
      </p>

      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
        ما آماده شنیدن پیام شما هستیم
      </h1>

      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        اگر درباره محصولات، خدمات، معرفی کسب‌وکار یا همکاری با Smart Market
        پرسشی دارید، از راه‌های ارتباطی زیر با ما تماس بگیرید.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="card">
            <p className="mb-3 font-extrabold">راه‌های ارتباطی</p>

            <ul className="space-y-3 text-sm leading-7">
              <li>📞 تلفن: <b>{site.phone}</b></li>
              <li>✉️ ایمیل: <b>{site.email}</b></li>
              <li>📍 نشانی: {site.address}</li>
              <li>🕘 ساعات کاری: {site.workingHours}</li>
            </ul>
          </div>

          <div className="card">
            <p className="mb-3 font-extrabold">
              سؤال‌های پرتکرار
            </p>

            <ul className="space-y-4 text-sm leading-7 text-stone-600">
              <li>
                <b className="text-stone-900">
                  Smart Market چه خدماتی ارائه می‌دهد؟
                </b>
                <br />
                بستری برای معرفی محصولات، خدمات و اطلاعات کاربردی است.
              </li>

              <li>
                <b className="text-stone-900">
                  چگونه می‌توانم کسب‌وکار خود را معرفی کنم؟
                </b>
                <br />
                از طریق فرم تماس درخواست خود را ارسال کنید تا شرایط همکاری
                بررسی شود.
              </li>

              <li>
                <b className="text-stone-900">
                  چگونه می‌توانم سؤال خود را مطرح کنم؟
                </b>
                <br />
                فرم تماس را تکمیل کنید یا از راه‌های ارتباطی بالا استفاده کنید.
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}
