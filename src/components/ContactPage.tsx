import { site } from '../data/site'
import { ContactForm } from './ContactForm'

export function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-teal-700">تماس با ما</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">بیایید درباره رشد کسب‌وکارتان حرف بزنیم</h1>
      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        جلسه اول رایگان است. فرم را پر کنید تا یک روز کاری بعد با شما تماس بگیریم، یا مستقیم زنگ بزنید؛ خوشحال می‌شویم صدایتان را بشنویم.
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
            <p className="mb-3 font-extrabold">پاسخ به سؤال‌های پرتکرار</p>
            <ul className="space-y-4 text-sm leading-7 text-stone-600">
              <li>
                <b className="text-stone-900">هزینه مشاوره اول چقدر است؟</b>
                <br />رایگان است؛ حدود ۳۰ دقیقه درباره وضعیت فعلی و بهترین مسیر حرف می‌زنیم.
              </li>
              <li>
                <b className="text-stone-900">حداقل بودجه برای شروع چقدر است؟</b>
                <br />بسته به کانال، معمولاً از ماهانه ۳ تا ۵ میلیون تومان می‌توان شروع کرد.
              </li>
              <li>
                <b className="text-stone-900">قراردادها چندماهه است؟</b>
                <br />ماهانه و منعطف؛ هر ماه با گزارش شفاف تصمیم به ادامه می‌گیرید.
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
