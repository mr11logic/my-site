import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { BlogPost, Language, UI_COPY } from '../data/portfolioData';

interface BlogModalProps {
  post: BlogPost | null;
  lang: Language;
  onClose: () => void;
}

export function BlogModal({ post, lang, onClose }: BlogModalProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setCopiedCode(false);
  }, [post?.id]);

  useEffect(() => {
    if (!post) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  const handleCopyCode = async () => {
    if (!post.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(post.codeSnippet.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      dir={lang === 'fa' ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030b0d]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <article
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[#0a1d22] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="text-[var(--accent-turquoise)] font-medium">
                {post.topic[lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{post.date[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime[lang]}</span>
            </div>
            <h3
              id="blog-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug"
            >
              {post.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.closeModal[lang]}
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-6">
          {post.paragraphs[lang].map((paragraph, idx) => (
            <p
              key={idx}
              className="text-[15px] leading-[1.8] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {post.codeSnippet && (
          <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[#061114] p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {post.codeSnippet.label[lang]}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)] cursor-pointer"
              >
                {copiedCode ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent-turquoise)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>
                  {copiedCode ? UI_COPY.codeCopied[lang] : UI_COPY.codeCopy[lang]}
                </span>
              </button>
            </div>
            <pre
              dir="ltr"
              className="font-mono-code overflow-x-auto text-xs leading-relaxed text-[#a8e6df]"
            >
              <code>{post.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-[#14b8a6] px-4 py-2 text-xs font-semibold text-[#051215] transition-colors hover:bg-[#2dd4bf] cursor-pointer"
          >
            {UI_COPY.closeModal[lang]}
          </button>
        </div>
      </article>
    </div>
  );
}
