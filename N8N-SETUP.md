# راه‌اندازی n8n برای فرم تماس پورتفولیو

## چه چیزی دریافت می‌شود؟

سرور سایت این JSON را با `POST` به Webhook می‌فرستد:

```json
{
  "source": "personal-portfolio",
  "name": "علی",
  "contact": "@Mrr_logic",
  "message": "سلام، برای یک بات تلگرام می‌خواستم صحبت کنم.",
  "lang": "fa",
  "submittedAt": "2026-12-13T10:00:00.000Z"
}
```

---

## مراحل در n8n

### ۱) ساخت ربات تلگرام

1. در تلگرام به [@BotFather](https://t.me/BotFather) برو
2. دستور `/newbot` را بزن و اسم و یوزرنیم بساز
3. **Token** را کپی کن (مثل `123456:ABC-DEF...`)

### ۲) پیدا کردن Chat ID خودت

1. یک پیام به ربات خودت بفرست
2. این آدرس را در مرورگر باز کن (توکن را جای‌گذاری کن):

```
https://api.telegram.org/bot<TOKEN>/getUpdates
```

3. در پاسخ JSON، مقدار `chat.id` را بردار (عدد، مثلاً `123456789`)

### ۳) Import ورکفلو

1. در n8n برو به **Workflows → Import from File**
2. فایل `n8n-portfolio-contact-workflow.json` را انتخاب کن
3. روی نود **Send Telegram** کلیک کن
4. Credential جدید بساز:
   - Type: **Telegram API**
   - Access Token: همان توکن BotFather
5. در فیلد **Chat ID** یکی از این کارها را بکن:
   - مستقیم عد چت‌آیدی خودت را بنویس، **یا**
   - در Environment Variables n8n مقدار `TELEGRAM_CHAT_ID` را ست کن (اگر از `$env` استفاده می‌کنی)

### ۴) فعال‌سازی Webhook

1. ورکفلو را **Active** کن
2. روی نود **Webhook** کلیک کن
3. آدرس Production را کپی کن، شبیه:

```
https://YOUR-N8N-DOMAIN/webhook/portfolio-contact
```

(مسیر `portfolio-contact` است — با آنچه در سرور انتظار می‌رود یکی است.)

### ۵) اتصال به سایت

در فایل `.env` پروژه (روی سرور):

```env
N8N_WEBHOOK_URL=https://YOUR-N8N-DOMAIN/webhook/portfolio-contact
```

اگر می‌خواهی یک Secret هم داشته باشی (اختیاری):

```env
N8N_WEBHOOK_SECRET=یک-رشته-تصادفی-قوی
```

در این صورت در n8n می‌توانی یک نود IF اضافه کنی که هدر `Authorization: Bearer ...` را چک کند. فعلاً ورکفلو پایه بدون اجباری کردن Secret کار می‌کند.

بعد از تغییر `.env`:

```bash
pm2 restart portfolio
# یا
npm run dev
```

### ۶) تست

1. فرم سایت را پر کن و ارسال بزن
2. باید در تلگرام پیام شبیه این بیاید:

```
📩 پیام جدید از سایت

👤 نام: علی
🔗 راه ارتباطی: @someone
🌐 زبان: FA
🕒 زمان: ...

💬 پیام:
سلام...
```

---

## ساخت دستی (بدون Import)

اگر Import کار نکرد، دو نود کافی است:

| نود | تنظیمات |
|-----|---------|
| **Webhook** | Method: `POST` · Path: `portfolio-contact` · Respond: When Last Node Finishes (یا با Respond to Webhook) |
| **Telegram → Send Message** | Chat ID: آیدی خودت · Text: از قالب پایین |

قالب متن:

```
📩 پیام جدید از سایت

👤 نام: {{ $json.body.name }}
🔗 راه ارتباطی: {{ $json.body.contact }}
🌐 زبان: {{ $json.body.lang }}
🕒 زمان: {{ $json.body.submittedAt }}

💬 پیام:
{{ $json.body.message }}
```

> نکته: در بعضی نسخه‌های n8n بدنه درخواست مستقیم روی `$json` است نه `$json.body`. اگر فیلدها خالی آمدند، از `{{ $json.name }}` استفاده کن.

---

## عیب‌یابی سریع

| مشکل | بررسی |
|------|--------|
| سایت `502` می‌دهد | URL ورکفلو اشتباه است یا ورکفلو Active نیست |
| پیام به تلگرام نمی‌رسد | Credential تلگرام / Chat ID اشتباه |
| فیلدها خالی‌اند | `$json.body.x` را به `$json.x` عوض کن |
| فقط در Test کار می‌کند | از URL **Production** استفاده کن نه Test |
