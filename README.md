# آکادمی آنلاین

پلتفرم آموزش آنلاین فارسی با رابط کاربری RTL — دوره‌های تخصصی هوش مصنوعی، یادگیری ماشین و محاسبات کوانتومی.

## تکنولوژی‌ها

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- فونت [Vazirmatn](https://github.com/rastikerdar/vazirmatn)

## قابلیت‌ها

- صفحات عمومی: خانه، دوره‌ها، جزئیات دوره، اساتید، درباره ما، تماس با ما
- ورود / ثبت‌نام (mock) با ذخیره session در `localStorage`
- پنل کاربر: پیشخوان و دوره‌های من
- پخش درس و ادامه یادگیری از آخرین ویدیوی مشاهده‌شده
- سبد خرید و پیش‌فاکتور با state واقعی (افزودن، حذف، checkout)
- صفحه دوره‌های هر استاد

## پیش‌نیازها

- Node.js 20 یا بالاتر
- npm

## راه‌اندازی

```bash
# نصب وابستگی‌ها
npm install

# اجرای محیط توسعه
npm run dev
```

سایت روی [http://localhost:3000](http://localhost:3000) در دسترس است.

## اسکریپت‌ها

| دستور | توضیح |
|--------|--------|
| `npm run dev` | سرور توسعه |
| `npm run build` | build تولید |
| `npm run start` | اجرای build تولید |
| `npm run lint` | بررسی ESLint |

## ساختار پروژه

```
src/
├── app/                 # صفحات App Router
├── components/          # کامپوننت‌های UI و layout
├── contexts/            # AuthContext، CartContext
├── hooks/               # هوک‌های مشترک
└── lib/                 # داده mock، utils، helpers
public/
└── images/              # تصاویر استاتیک
```

## مسیرهای اصلی

| مسیر | توضیح |
|------|--------|
| `/` | صفحه اصلی |
| `/courses` | فهرست دوره‌ها |
| `/courses/[slug]` | جزئیات دوره |
| `/courses/[slug]/watch/[chapterId]` | پخش درس |
| `/teachers` | اساتید |
| `/teachers/[id]` | دوره‌های یک استاد |
| `/login` | ورود / ثبت‌نام |
| `/dashboard` | پیشخوان کاربر |
| `/dashboard/courses` | دوره‌های من |
| `/cart` | سبد خرید |
| `/checkout` | پیش‌فاکتور |
| `/about` | درباره ما |
| `/contact` | تماس با ما |

## مدیریت state (دمو)

داده‌ها فعلاً mock هستند و در مرورگر ذخیره می‌شوند:

| کلید localStorage | کاربرد |
|-------------------|--------|
| `academy-logged-in` | وضعیت ورود |
| `academy-enrolled` | دوره‌های ثبت‌نام‌شده |
| `academy-last-watched` | آخرین درس هر دوره |
| `academy-cart` | سبد خرید |

## یادداشت

این پروژه front-end دمو است و backend واقعی (API، درگاه پرداخت، احراز هویت سرور) ندارد.
# academy-online
