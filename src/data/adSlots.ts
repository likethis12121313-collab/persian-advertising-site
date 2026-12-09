export interface AdSlot {
  id: string
  name: string
  size: string
  placement: string
  price: string
  description: string
}

const adSlots: AdSlot[] = [
  {
    id: 'header-banner',
    name: 'بنر هدر سایت',
    size: '۹۷۰ × ۲۵۰',
    placement: 'بالای صفحه اصلی و مقالات',
    price: 'ماهانه ۱۲ میلیون تومان',
    description:
      'پربازدیدترین جایگاه سایت؛ مناسب معرفی کمپین، جشنواره فروش و برندینگ.',
  },
  {
    id: 'sidebar-box',
    name: 'باکس سایدبار',
    size: '۳۰۰ × ۲۵۰',
    placement: 'کنار مقالات و خدمات',
    price: 'ماهانه ۷ میلیون تومان',
    description:
      'نمایش ثابت در کنار محتوای آموزشی؛ مناسب کسب‌وکارهای B2B و خدمات.',
  },
  {
    id: 'inline-native',
    name: 'تبلیغ همسان درون محتوا',
    size: 'همسان با متن',
    placement: 'میان مقالات و صفحه اصلی',
    price: 'ماهانه ۵ میلیون تومان',
    description:
      'هماهنگ با ظاهر سایت و بدون حس تبلیغ مزاحم؛ نرخ کلیک بالا و طبیعی.',
  },
]

export default adSlots
