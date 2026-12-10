
export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  icon: string
  priceHint: string
}

const services: Service[] = [
  {
    id: 'electronics',
    title: 'موبایل و لوازم الکترونیکی',
    description: 'انواع موبایل، تبلت، هدفون و لوازم جانبی.',
    features: ['موبایل هوشمند', 'هدفون و هندزفری', 'لوازم جانبی'],
    icon: '📱',
    priceHint: 'قیمت به افغانی',
  },
  {
    id: 'fashion',
    title: 'لباس و کفش',
    description: 'انواع لباس، کفش و پوشاک برای استفاده روزمره.',
    features: ['لباس مردانه', 'لباس زنانه', 'کفش و کیف'],
    icon: '👕',
    priceHint: 'قیمت به افغانی',
  },
  {
    id: 'home',
    title: 'لوازم خانه و آشپزخانه',
    description: 'وسایل کاربردی برای خانه و آشپزخانه.',
    features: ['وسایل آشپزخانه', 'لوازم دکوراسیون', 'وسایل خانه'],
    icon: '🏠',
    priceHint: 'قیمت به افغانی',
  },
  {
    id: 'digital',
    title: 'وسایل دیجیتال',
    description: 'محصولات دیجیتال و تجهیزات کامپیوتری.',
    features: ['لپ‌تاپ', 'لوازم کامپیوتر', 'تجهیزات دیجیتال'],
    icon: '💻',
    priceHint: 'قیمت به افغانی',
  },
  {
    id: 'beauty',
    title: 'زیبایی و مراقبت شخصی',
    description: 'محصولات مراقبت شخصی و لوازم زیبایی.',
    features: ['لوازم مراقبت شخصی', 'لوازم آرایشی', 'ابزار زیبایی'],
    icon: '✨',
    priceHint: 'قیمت به افغانی',
  },
  {
    id: 'sports',
    title: 'ورزش و سرگرمی',
    description: 'وسایل ورزشی و تجهیزات سرگرمی.',
    features: ['وسایل ورزشی', 'تجهیزات تمرین', 'لوازم تفریحی'],
    icon: '⚽',
    priceHint: 'قیمت به افغانی',
  },
]

export default services

export function findService(id: string) {
  return services.find((service) => service.id === id)
}
