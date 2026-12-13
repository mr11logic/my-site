# Ali (Logic) — Personal Portfolio

پورتفولیو شخصی دو زبانه (فارسی / انگلیسی) با تم Dark Teal + Turquoise، سایدبار ثابت، پروژه‌ها، بلاگ و فرم تماس متصل به n8n → تلگرام.

## ویژگی‌ها

- زبان پیش‌فرض: **فارسی** (سوییچ به English)
- پالت: Dark Teal + Turquoise
- سایدبار ثابت (سبک Brittany Chiang)
- فرم تماس → بک‌اند Express → n8n Webhook یا مستقیم تلگرام
- React + Vite + TypeScript + Tailwind

## اجرای محلی

```bash
npm install
cp .env.example .env   # سپس مقادیر را پر کن
npm run dev
```

سایت روی `http://localhost:3000` بالا می‌آید.

## متغیرهای محیطی (`.env`)

```env
N8N_WEBHOOK_URL=https://your-n8n.com/webhook/portfolio-contact
N8N_WEBHOOK_SECRET=          # اختیاری
TELEGRAM_BOT_TOKEN=          # اختیاری — اگر n8n نداری
TELEGRAM_CHAT_ID=            # اختیاری — چت‌آیدی خودت
```

اولویت با `N8N_WEBHOOK_URL` است. اگر خالی باشد و توکن تلگرام پر باشد، مستقیم به تلگرام می‌فرستد.

## بیلد برای انتشار

```bash
npm run build
```

خروجی در پوشه `dist/` است. برای سرو کردن با همان سرور Express:

```bash
npm start
```

یا فایل‌های `dist` را روی هر هاست استاتیک بگذار و API تماس را جداگانه (مثلاً روی یک VPS کوچک یا Cloudflare Worker) نگه دار.

## ویرایش محتوا

همه متن‌ها، پروژه‌ها و بلاگ‌ها در این فایل هستند:

```
src/data/portfolioData.ts
```

## ساختار

```
src/
  data/portfolioData.ts   ← همه متن‌ها و پروژه‌ها
  components/             ← Sidebar, ContactForm, Modals
  App.tsx
server.ts                 ← API فرم تماس + سرو dist
```
