import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { Language, ProjectItem, UI_COPY } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      dir={lang === 'fa' ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030b0d]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[#0a1d22] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-[var(--accent-turquoise)] tabular-nums">
              <span>{project.year}</span>
              <span aria-hidden="true" className="mx-2 text-[var(--text-muted)]">
                ·
              </span>
              <span className="text-[var(--text-secondary)]">
                {project.stack.join(' · ')}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug"
            >
              {project.title[lang]}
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

        <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#071418]">
          {!imageError ? (
            <img
              src={project.image}
              alt={project.imageAlt[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="aspect-[4/3] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0b232a] to-[#071418] p-6 text-center">
              <Layers className="h-8 w-8 text-[var(--accent-turquoise)]" />
              <span className="text-sm font-medium text-[var(--text-secondary)]">
                {project.title[lang]}
              </span>
            </div>
          )}
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {project.summary[lang]}
        </p>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
          <h4 className="text-xs font-semibold tracking-wide text-[var(--text-primary)]">
            {UI_COPY.highlightsLabel[lang]}
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            {project.highlights[lang].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-turquoise)]"
                />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[#071418] p-4">
          <div className="text-xs font-semibold text-[var(--accent-turquoise)]">
            {UI_COPY.architectureLabel[lang]}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.architectureNote[lang]}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-[#14b8a6] px-4 py-2 text-xs font-semibold text-[#051215] transition-colors hover:bg-[#2dd4bf] cursor-pointer"
          >
            {UI_COPY.closeModal[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
