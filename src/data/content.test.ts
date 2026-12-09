import { describe, expect, it } from 'vitest'
import services, { findService } from './services'
import articles, { findArticle } from './articles'

describe('نگاشت خدمات', () => {
  it('هر خدمت شناسه یکتا دارد', () => {
    const ids = services.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(services.length).toBeGreaterThanOrEqual(5)
  })

  it('جست‌وجوی دقیق خدمت کار می‌کند', () => {
    for (const service of services) expect(findService(service.id)).toBe(service)
    expect(findService('missing')).toBeUndefined()
  })
})

describe('نگاشت مقالات', () => {
  it('هر مقاله اسلاگ یکتا دارد', () => {
    const slugs = articles.map((a) => a.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(articles.length).toBeGreaterThanOrEqual(4)
  })

  it('جست‌وجوی دقیق مقاله کار می‌کند', () => {
    for (const article of articles) expect(findArticle(article.slug)).toBe(article)
    expect(findArticle('missing')).toBeUndefined()
    expect(findArticle('')).toBeUndefined()
  })
})
