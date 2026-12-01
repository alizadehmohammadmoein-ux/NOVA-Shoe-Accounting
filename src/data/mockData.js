// داده‌های آزمایشی کانسپت NOVA؛ اعداد صرفاً برای نمایش رابط کاربری هستند.
import {
  ShoppingBag,
  Receipt,
  Boxes,
  Truck,
  RefreshCw,
  Database,
  HardDrive,
  RotateCcw,
} from 'lucide-react';

export const user = { name: 'سارا محمدی', role: 'مدیر فروشگاه', initial: 'س' };

export const stats = [
  {
    id: 'sales',
    label: 'فروش امروز',
    value: 48.2,
    decimals: 1,
    unit: 'میلیون تومان',
    change: 12.4,
    tone: 'sales',
    icon: ShoppingBag,
    spark: [22, 28, 25, 34, 31, 40, 38, 46, 48],
  },
  {
    id: 'invoices',
    label: 'فاکتورهای امروز',
    value: 126,
    unit: 'فاکتور',
    change: 8.1,
    tone: 'neutral',
    icon: Receipt,
    spark: [60, 72, 68, 80, 92, 88, 104, 112, 126],
  },
  {
    id: 'stock',
    label: 'موجودی کالا',
    value: 1840,
    unit: 'جفت',
    change: -3.2,
    tone: 'warning',
    icon: Boxes,
    spark: [2100, 2060, 2020, 1980, 1960, 1930, 1900, 1870, 1840],
  },
  {
    id: 'purchases',
    label: 'فاکتورهای خرید امروز',
    value: 23,
    unit: 'فاکتور',
    change: 5.6,
    tone: 'purchase',
    icon: Truck,
    spark: [12, 14, 13, 17, 16, 19, 20, 22, 23],
  },
];

export const months = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند',
];

// روند مبالغ ثبت‌شدهٔ فروش و خرید؛ واحد هر مقدار میلیون تومان است.
export const salesTrend = {
  sales: [310, 342, 368, 355, 402, 438, 471, 455, 502, 540, 566, 612],
  purchases: [198, 218, 230, 224, 246, 260, 288, 280, 304, 330, 348, 372],
  dailySales: [42, 68, 54, 91, 77, 104, 86],
  dailyPurchases: [18, 30, 24, 42, 35, 48, 39],
};

// سهم هر گروه از مبلغ فروش؛ جمع درصدها برابر با ۱۰۰ است.
export const categories = [
  { name: 'اسنیکر', value: 42, color: 'var(--category-1)' },
  { name: 'کفش رسمی', value: 24, color: 'var(--category-2)' },
  { name: 'کتانی ورزشی', value: 18, color: 'var(--category-3)' },
  { name: 'بوت', value: 10, color: 'var(--category-4)' },
  { name: 'صندل و دمپایی', value: 6, color: 'var(--category-5)' },
];

// خلاصهٔ ماهانهٔ شش ماه اخیر، با داده‌های نمونه.
export const monthlyReport = [
  { month: 'اسفند', sales: 612, purchases: 372, salesInvoices: 126, purchaseInvoices: 23 },
  { month: 'بهمن', sales: 566, purchases: 348, salesInvoices: 119, purchaseInvoices: 21 },
  { month: 'دی', sales: 540, purchases: 330, salesInvoices: 114, purchaseInvoices: 20 },
  { month: 'آذر', sales: 502, purchases: 304, salesInvoices: 108, purchaseInvoices: 19 },
  { month: 'آبان', sales: 455, purchases: 280, salesInvoices: 101, purchaseInvoices: 18 },
  { month: 'مهر', sales: 471, purchases: 288, salesInvoices: 104, purchaseInvoices: 19 },
];

export const activities = [
  {
    id: 1,
    type: 'فروش',
    icon: ShoppingBag,
    tone: 'sales',
    title: 'فاکتور فروش ۱۰۲۴',
    detail: 'اسنیکر چرمی سفید · سایز ۴۱',
    party: 'مریم احمدی',
    amount: 3_850_000,
    status: 'تکمیل‌شده',
    statusTone: 'success',
    time: '۱۰ دقیقه پیش',
  },
  {
    id: 2,
    type: 'خرید',
    icon: Truck,
    tone: 'purchase',
    title: 'فاکتور خرید ۲۰۳۱',
    detail: '۶۰ جفت کفش رسمی مردانه',
    party: 'تولیدی آریا',
    amount: 42_000_000,
    status: 'در انتظار تأیید',
    statusTone: 'warning',
    time: '۴۵ دقیقه پیش',
  },
  {
    id: 3,
    type: 'فروش',
    icon: ShoppingBag,
    tone: 'sales',
    title: 'فاکتور فروش ۱۰۲۳',
    detail: 'کتانی ورزشی مشکی · سایز ۴۳',
    party: 'امیرحسین کریمی',
    amount: 2_950_000,
    status: 'تکمیل‌شده',
    statusTone: 'success',
    time: '۱ ساعت پیش',
  },
  {
    id: 4,
    type: 'مرجوعی',
    icon: RotateCcw,
    tone: 'error',
    title: 'مرجوعی فاکتور ۱۰۱۷',
    detail: 'بوت چرم قهوه‌ای · سایز ۳۸',
    party: 'نگار رضایی',
    amount: 4_200_000,
    status: 'مرجوع شد',
    statusTone: 'error',
    time: '۳ ساعت پیش',
  },
  {
    id: 5,
    type: 'فروش',
    icon: ShoppingBag,
    tone: 'sales',
    title: 'فاکتور فروش ۱۰۲۲',
    detail: 'صندل تابستانی · سایز ۴۰',
    party: 'علی نوری',
    amount: 1_250_000,
    status: 'تکمیل‌شده',
    statusTone: 'success',
    time: 'دیروز',
  },
];

export const systemStatus = [
  { id: 'sync', icon: RefreshCw, name: 'همگام‌سازی داده', note: 'آخرین به‌روزرسانی: ۲ دقیقه پیش', tone: 'success', state: 'آنلاین' },
  { id: 'backup', icon: Database, name: 'پشتیبان‌گیری', note: 'آخرین نسخه: امروز ۰۳:۰۰', tone: 'success', state: 'سالم' },
  { id: 'storage', icon: HardDrive, name: 'فضای ذخیره‌سازی', note: '۶۴٪ استفاده‌شده', tone: 'warning', state: 'قابل‌قبول', meter: 64 },
];
