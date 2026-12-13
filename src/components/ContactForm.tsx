import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/portfolioData';

interface ContactFormProps {
  lang: Language;
}

type SubmitState = 'idle' | 'submitting' | 'success-live' | 'success-preview' | 'error';

export function ContactForm({ lang }: ContactFormProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedContact || !trimmedMessage) {
      setSubmitState('error');
      setErrorMessage(
        lang === 'fa'
          ? 'لطفاً هر سه فیلد کوتاه را پر کنید.'
          : 'Please complete all three fields before sending.'
      );
      return;
    }

    setSubmitState('submitting');

    const payload = {
      source: 'personal-portfolio',
      name: trimmedName,
      contact: trimmedContact,
      message: trimmedMessage,
      lang,
      submittedAt: new Date().toISOString(),
    };

    // On static hosts (e.g. GitHub Pages) use VITE_N8N_WEBHOOK_URL.
    // On Node/Express host, /api/contact is preferred (keeps webhook private).
    const staticWebhook = (import.meta as any).env?.VITE_N8N_WEBHOOK_URL as
      | string
      | undefined;
    const endpoint = staticWebhook?.trim() || '/api/contact';
    const isDirectN8n = Boolean(staticWebhook?.trim());

    try {
    const requestBody = isDirectN8n
      ? new URLSearchParams({
          source: payload.source,
          name: payload.name,
          contact: payload.contact,
          message: payload.message,
          lang: payload.lang,
          submittedAt: payload.submittedAt,
        })
      : JSON.stringify({
          name: trimmedName,
          contact: trimmedContact,
          message: trimmedMessage,
          lang,
        });
    
    const response = await fetch(endpoint, {
      method: 'POST',
      ...(isDirectN8n ? {} : {
        headers: { 'Content-Type': 'application/json' },
      }),
      body: requestBody,
    });
        }),
      });

      if (isDirectN8n) {
        if (!response.ok) {
          setSubmitState('error');
          setErrorMessage(
            lang === 'fa'
              ? 'خطایی در ارسال رخ داد. لطفاً مستقیم در تلگرام پیام دهید.'
              : 'Something went wrong. Please message me directly on Telegram.'
          );
          return;
        }
        setName('');
        setContact('');
        setMessage('');
        setSubmitState('success-live');
        return;
      }

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setSubmitState('error');
        setErrorMessage(
          data.error ||
            (lang === 'fa'
              ? 'خطایی در ارسال رخ داد. لطفاً مستقیم در تلگرام پیام دهید.'
              : 'Something went wrong. Please message me directly on Telegram.')
        );
        return;
      }

      setName('');
      setContact('');
      setMessage('');
      setSubmitState(data.mode === 'preview' ? 'success-preview' : 'success-live');
    } catch {
      setSubmitState('error');
      setErrorMessage(
        lang === 'fa'
          ? 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.'
          : 'Network error reaching the server. Please try again.'
      );
    }
  };

  return (
    <div className="space-y-8">
      {/* Direct contact channels */}
      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href={PROFILE.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[56px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Send className="h-4 w-4 shrink-0 text-[var(--accent-turquoise)]" />
            <div className="min-w-0">
              <div className="text-xs text-[var(--text-muted)]">
                {UI_COPY.telegramDirect[lang]}
              </div>
              <div
                dir="ltr"
                className="truncate text-sm font-medium text-[var(--text-primary)]"
              >
                {PROFILE.telegramHandle}
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-turquoise)]" />
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="group flex min-h-[56px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-start transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)] cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Mail className="h-4 w-4 shrink-0 text-[var(--accent-turquoise)]" />
            <div className="min-w-0">
              <div className="text-xs text-[var(--text-muted)]">
                {copiedEmail ? UI_COPY.copiedEmail[lang] : UI_COPY.copyEmail[lang]}
              </div>
              <div
                dir="ltr"
                className="truncate text-sm font-medium text-[var(--text-primary)]"
              >
                {PROFILE.email}
              </div>
            </div>
          </div>
          {copiedEmail ? (
            <Check className="h-4 w-4 shrink-0 text-[var(--accent-turquoise)]" />
          ) : (
            <Copy className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-turquoise)]" />
          )}
        </button>
      </div>

      {/* Ultra-short n8n -> Telegram notification form */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="mb-5">
          <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
            {UI_COPY.formTitle[lang]}
          </h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {UI_COPY.formSubtitle[lang]}
          </p>
        </div>

        {submitState === 'success-live' || submitState === 'success-preview' ? (
          <div className="space-y-4 rounded-lg border border-[#2dd4bf]/25 bg-[#081b20] p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-turquoise)]" />
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {submitState === 'success-live'
                  ? UI_COPY.successLive[lang]
                  : UI_COPY.successPreview[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {UI_COPY.sendAnother[lang]}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  {UI_COPY.fieldName[lang]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={UI_COPY.placeholderName[lang]}
                  className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[#071418] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-turquoise)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-handle"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  {UI_COPY.fieldContact[lang]}
                </label>
                <input
                  id="contact-handle"
                  type="text"
                  required
                  maxLength={120}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={UI_COPY.placeholderContact[lang]}
                  className="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[#071418] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-turquoise)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                {UI_COPY.fieldMessage[lang]}
              </label>
              <textarea
                id="contact-message"
                required
                rows={3}
                maxLength={1500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={UI_COPY.placeholderMessage[lang]}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#071418] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-turquoise)] focus:outline-none resize-y"
              />
            </div>

            {submitState === 'error' && errorMessage && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex items-center justify-end pt-1">
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14b8a6] px-5 py-2.5 text-sm font-semibold text-[#051215] transition-colors duration-150 hover:bg-[#2dd4bf] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitState === 'submitting'
                    ? UI_COPY.sendingButton[lang]
                    : UI_COPY.submitButton[lang]}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
