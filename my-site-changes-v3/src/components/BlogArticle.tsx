import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BlogPost, Language, UI_COPY } from '../data/portfolioData';
import { HREF } from '../routes';

interface BlogArticleProps {
  post: BlogPost;
  lang: Language;
}

export function BlogArticle({ post, lang }: BlogArticleProps) {
  const [copiedCode, setCopiedCode] = useState(false);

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
      <article>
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
            <h1
              className="mt-2 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug"
            >
              {post.title[lang]}
            </h1>
          </div>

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

        <a
          href={HREF.blog}
          className="mt-8 inline-block text-sm text-[var(--accent-turquoise)] underline underline-offset-4"
        >
          {UI_COPY.blogHeading[lang]}
        </a>
      </article>
  );
}
