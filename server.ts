import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

interface ContactPayload {
  name?: unknown;
  contact?: unknown;
  message?: unknown;
  lang?: unknown;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req, res) => {
    const body = (req.body ?? {}) as ContactPayload;
    const name = sanitizeText(body.name, 100);
    const contact = sanitizeText(body.contact, 120);
    const message = sanitizeText(body.message, 1500);
    const lang = body.lang === 'en' ? 'en' : 'fa';

    if (!name || !contact || !message) {
      res.status(400).json({
        ok: false,
        error:
          lang === 'fa'
            ? 'لطفاً نام، راه ارتباطی و پیام خود را کامل وارد کنید.'
            : 'Please fill in your name, contact handle, and message.',
      });
      return;
    }

    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
    const n8nSecret = process.env.N8N_WEBHOOK_SECRET?.trim();
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const telegramChatId = process.env.TELEGRAM_CHAT_ID?.trim();

    const submittedAt = new Date().toISOString();

    if (n8nWebhookUrl) {
      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (n8nSecret) {
          headers['Authorization'] = `Bearer ${n8nSecret}`;
        }

        const upstream = await fetch(n8nWebhookUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            source: 'personal-portfolio',
            name,
            contact,
            message,
            lang,
            submittedAt,
          }),
          signal: AbortSignal.timeout(8000),
        });

        if (!upstream.ok) {
          res.status(502).json({
            ok: false,
            error:
              lang === 'fa'
                ? 'اتصال به وب‌هوک n8n با خطا مواجه شد. لطفاً از تلگرام پیام دهید.'
                : 'Could not reach the n8n webhook. Please message me directly on Telegram.',
          });
          return;
        }

        res.json({ ok: true, mode: 'n8n' });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error:
            lang === 'fa'
              ? 'خطا در برقراری ارتباط با سرویس n8n. لطفاً کمی بعد دوباره تلاش کنید.'
              : 'Network timeout reaching n8n. Please try again or reach out via Telegram.',
        });
        return;
      }
    }

    if (telegramToken && telegramChatId) {
      try {
        const text = [
          '📩 New Portfolio Message',
          `Name: ${name}`,
          `Contact: ${contact}`,
          `Language: ${lang.toUpperCase()}`,
          '',
          message,
        ].join('\n');

        const tgRes = await fetch(
          `https://api.telegram.org/bot${telegramToken}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: telegramChatId,
              text,
            }),
            signal: AbortSignal.timeout(8000),
          }
        );

        if (!tgRes.ok) {
          res.status(502).json({
            ok: false,
            error:
              lang === 'fa'
                ? 'ارسال پیام به تلگرام انجام نشد.'
                : 'Telegram delivery failed.',
          });
          return;
        }

        res.json({ ok: true, mode: 'telegram' });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error:
            lang === 'fa'
              ? 'خطا در ارسال به تلگرام.'
              : 'Error contacting Telegram API.',
        });
        return;
      }
    }

    // Preview mode when N8N_WEBHOOK_URL is not yet configured in environment secrets
    res.json({
      ok: true,
      mode: 'preview',
      payloadPreview: {
        source: 'personal-portfolio',
        name,
        contact,
        message,
        lang,
        submittedAt,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
