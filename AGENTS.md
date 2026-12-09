# نگارین — راهنمای ایجنت

سایت محتوایی فارسی و راست‌به‌چپ (TanStack Start + React 19) برای آژانس تبلیغات آنلاین. سبد خرید، پرداخت، احراز هویت و دیتابیس ندارد؛ تنها تعامل سرور، فرم تماس Netlify است.

## معماری

- فایل‌روت‌ها در `src/routes/` (`index`، `services`، `articles`، `articles.$slug`، `advertise`، `contact`) و لی‌آوت سراسری در `src/routes/__root.tsx` (تگ `html` با `lang="fa" dir="rtl"`، فونت وزیرمتن، هدر/فوتر، متادیتای فارسی و `og:locale: fa_IR`).
- محتوای فارسی در `src/data/`: `site.ts` (برند/ناوبری/آمار)، `services.ts` (۶ خدمت)، `articles.ts` (۵ مقاله با `slug`)، `adSlots.ts` (۳ جایگاه).
- کامپوننت‌های صفحه در `src/components/`: `HomePage`، `ServicesPage`، `ArticlesPage`/`ArticlePage`، `AdvertisePage`، `ContactPage`، `ContactForm`، `AdBanner`، `SiteHeader`/`SiteFooter`.
- استایل سراسری `src/styles.css` (فونت وزیرمتن، کلاس‌های `action`/`action-secondary`/`card`)؛ رنگ غالب teal-700 با لهجه amber برای CTA و بنر تبلیغ.

## قراردادها

- همه متن‌های کاربر فارسی است؛ اعداد نمایشی فارسی (۱۲۳…) در محتوا، اما شناسه‌ها/اسلاگ‌ها انگلیسی (`google-ads`، `header-banner`).
- لینک‌های داخلی فقط با `Link` تایپ‌شده TanStack؛ اسلاگ ناموجود مقاله باید `notFound()` بدهد (صفحه ۴۰۴ فارسی).
- فرم تماس (`name="contact"`) فیلدهای `name`، `phone`، `topic`، `message` و honeypot ‏`bot-field`‏ را URL-encoded به `contactForm.endpoint` (`/__forms.html`) پست می‌کند؛ پاسخ OK با بدنه حاوی `data-netlify=` موفقیت نیست. وضعیت‌های pending/error/success، حفظ اطلاعات هنگام خطا و دکمه «ارسال درخواست جدید» حفظ شود.
- `public/__forms.html` باید نام فرم و همه فیلدها را دقیقاً آینه کند؛ تست `ContactForm.test.tsx` همین را assert می‌کند.

## توسعه

- نود ۲۲.۱۳+ / ۲۴ / ۲۶؛ وابستگی‌ها از همین دایرکتوری نصب شود. قبل از `typecheck` یک‌بار `dev` یا `build` برای تولید تایپ روت‌ها اجرا شود. بیلد تایپ‌چک نمی‌کند.
- تست‌ها: `src/components/ContactForm.test.tsx` (ارسال، خطای HTTP/شبکه، تکراری، تایم‌اوت، هماهنگی ثبت‌نام) و `src/data/content.test.ts` (یکتایی شناسه/اسلاگ و lookup دقیق).
- تغییر محتوا فقط در `src/data/`؛ افزودن خدمت/مقاله/جایگاه نیازی به تغییر روت ندارد (صفحه جزئیات فقط برای مقالات وجود دارد).
- `netlify.toml` با `vite build` به `dist/client` دیپلوی می‌شود؛ تشخیص فرم Netlify باید روی سایت فعال باشد.
