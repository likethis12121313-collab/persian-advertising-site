
import { Link } from '@tanstack/react-router'
import articles, { type Article } from '../data/articles'
import { AdBanner } from './AdBanner'

export function ArticlesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold text-teal-700">
        مجله Smart Market
      </p>

      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
        مقالات و مطالب کاربردی
      </h1>

      <p className="mt-4 max-w-3xl leading-8 text-stone-600">
        در این بخش می‌توانید مطالب آموزشی و اطلاعات کاربردی درباره خرید،
        فروش، محصولات و کسب‌وکارها را مطالعه کنید و انتخاب‌های آگاهانه‌تری داشته باشید.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      <div className="mt-10">
        <AdBanner compact />
      </div>
    </main>
  )
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      to="/articles/$slug"
      params={{ slug: article.slug }}
      className="card group flex flex-col"
    >
      <p className="mb-2 text-xs font-bold text-teal-700">
        {article.category} • {article.date} • {article.readingTime}
      </p>

      <h2 className="mb-2 font-bold leading-8 group-hover:text-teal-700">
        {article.title}
      </h2>

      <p className="line-clamp-3 flex-1 text-sm leading-7 text-stone-600">
        {article.excerpt}
      </p>

      <span className="mt-4 text-sm font-bold">
        مطالعه مقاله ←
      </span>
    </Link>
  )
}
