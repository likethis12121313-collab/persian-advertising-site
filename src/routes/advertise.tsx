import { createFileRoute } from '@tanstack/react-router'
import { AdvertisePage } from '../components/AdvertisePage'

export const Route = createFileRoute('/advertise')({ component: AdvertisePage })
