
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
    name: 'بنر ویژه فروشگاه',
    size: 'بنر بزرگ',
    placement: 'بالای صفحه اصلی',
    price: 'برای قیمت تماس بگیرید',
    description:
      'مناسب معرفی فروشگاه‌ها، تخفیف‌ها و محصولات ویژه در افغانستان.',
  },
  {
    id: 'sidebar-box',
    name: 'معرفی فروشنده',
    size: 'باکس تبلیغاتی',
    placement: 'کنار مقالات و محصولات',
    price: 'برای قیمت تماس بگیرید',
    description:
      'جایگاهی برای معرفی فروشندگان و کسب‌وکارهای همکار با Smart Market.',
  },
  {
    id: 'inline-native',
    name: 'محصول ویژه',
    size: 'نمایش همسان',
    placement: 'میان فهرست محصولات',
    price: 'برای قیمت تماس بگیرید',
    description:
      'نمایش محصولات منتخب برای جلب توجه خریداران.',
  },
]

export default adSlots
