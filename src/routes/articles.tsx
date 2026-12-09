import { createFileRoute } from '@tanstack/react-router'
import { ArticlesPage } from '../components/ArticlesPage'

export const Route = createFileRoute('/articles')({ component: ArticlesPage })
