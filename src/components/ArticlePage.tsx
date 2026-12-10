
import { Link } from '@tanstack/react-router'
import articles, { type Article } from '../data/articles'
import { ContactForm } from './ContactForm'
import { AdBanner } from './AdBanner'

export function ArticlePage({ article }: { article: Article }) {
  const related = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2)

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/articles"
        className="text-sm font-bold text-teal-700 underline"
      >
        → بازگشت به همه مقالات
      </Link>

      <p className="mt-6 text-xs font-bold text-teal-700">
        {article.category} • {article.date} • زمان مطالعه: {article.readingTime}
      </p>

      <h1 className="mt-2 text-2xl font-extrabold leading-10 sm:text-4xl sm:leading-[3.2rem]">
        {article.title}
      </h1>

      <p className="mt-4 rounded-2xl bg-teal-50 p-5 text-sm leading-8 text-teal-950 sm:text-base">
        {article.excerpt}
      </p>

      <div className="mt-8 space-y-6">
        {article.content.map((paragraph, i) => (
          <p key={i} className="leading-9 text-stone-700">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-10">
        <AdBanner compact />
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-10">
          <h2
            id="related-heading"
            className="mb-4 text-xl font-extrabold"
          >
            مطالب پیشنهادی برای مطالعه بیشتر
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/articles/$slug"
                params={{ slug: item.slug }}
                className="card group"
              >
                <p className="text-xs font-bold text-teal-700">
                  {item.category}
                </p>

                <h3 className="mt-1 font-bold leading-8 group-hover:text-teal-700">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <h2 className="mb-4 text-xl font-extrabold">
          پرسش یا پیشنهاد دارید؟
        </h2>
        <ContactForm />
      </div>
    </main>
  )
}
