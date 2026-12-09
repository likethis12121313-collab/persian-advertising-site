import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-2xl p-8 text-center">
      <p className="text-5xl">🔍</p>
      <h1 className="mt-4 text-3xl font-extrabold">صفحه پیدا نشد</h1>
      <p className="mt-3 leading-8 text-stone-600">
        به نظر می‌رسد آدرس اشتباه است یا این صفحه منتقل شده است.
      </p>
      <Link to="/" className="action mt-6">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  )
}
