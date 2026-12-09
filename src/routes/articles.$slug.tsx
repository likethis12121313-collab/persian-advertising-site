import { createFileRoute, notFound } from '@tanstack/react-router'
import { findArticle } from '../data/articles'
import { site } from '../data/site'
import { ArticlePage } from '../components/ArticlePage'

export const Route = createFileRoute('/articles/$slug')({
  loader: ({ params }) => {
    const article = findArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} | ${site.name}` },
            { name: 'description', content: loaderData.excerpt },
            { property: 'og:title', content: `${loaderData.title} | ${site.name}` },
            { property: 'og:description', content: loaderData.excerpt },
          ],
        }
      : {},
  component: ArticleRoute,
})

function ArticleRoute() {
  const article = Route.useLoaderData()
  return <ArticlePage key={article.slug} article={article} />
}
