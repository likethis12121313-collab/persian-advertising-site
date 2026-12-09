# نگارین — آژانس تبلیغات و بازاریابی آنلاین

وب‌سایت فارسی، راست‌به‌چپ و موبایل‌دوست آژانس تبلیغاتی نگارین؛ معرفی خدمات تبلیغات آنلاین، مقالات آموزشی، جایگاه‌های رزرو تبلیغ و فرم تماس.

## فناوری‌ها

- [TanStack Start](https://tanstack.com/start) با React 19 و فایل‌روت‌ها (`src/routes/`)
- Tailwind CSS 4 برای استایل، فونت وزیرمتن از Google Fonts
- فرم تماس با [Netlify Forms](https://docs.netlify.com/forms/setup/) (نام فرم: `contact`)
- تست با Vitest و Testing Library

## اجرای محلی

```bash
npm install --no-package-lock
npm run dev
```

سپس مرورگر را روی آدرس نمایش‌داده‌شده باز کنید (معمولاً `http://localhost:3000`).

اسکریپت‌های دیگر:

```bash
npm run build        # خروجی production در dist/client
npm run typecheck    # بررسی تایپ (اول یک‌بار dev یا build را اجرا کنید تا تایپ روت‌ها ساخته شود)
npm test             # اجرای تست‌ها
npm run format:check # بررسی فرمت با Prettier
```

## ساختار پروژه

- `src/data/site.ts` — نام برند، توضیحات، لینک‌های ناوبری و آمار
- `src/data/services.ts` — شش خدمت تبلیغاتی با شناسه، ویژگی‌ها و راهنمای قیمت
- `src/data/articles.ts` — پنج مقاله آموزشی فارسی با اسلاگ و متن کامل
- `src/data/adSlots.ts` — سه جایگاه تبلیغاتی (هدر، سایدبار، همسان)
- `src/components/` — هدر/فوتر، صفحه خانه، خدمات، مقالات، تماس، رزرو تبلیغ، بنر تبلیغ و فرم تماس
- `src/routes/` — روت‌های `/`، `/services`، `/articles`، `/articles/$slug`، `/advertise` و `/contact`
- `public/__forms.html` — ثبت استاتیک فرم `contact` برای Netlify

## فرم تماس

فرم به صورت URL-encoded به `/__forms.html` پست می‌شود و پاسخ HTML ثبت‌نام را موفقیت حساب نمی‌کند. در پیش‌نمایش محلی ارسال پردازش نمی‌شود؛ روی دیپلوی Netlify با فعال بودن تشخیص فرم کار می‌کند. هر تغییر نام فرم یا فیلدها را در هر دو فایل `ContactForm.tsx` و `public/__forms.html` هماهنگ نگه دارید.
