import { Github, Globe, Linkedin, Mail, Send } from 'lucide-react';
import {
  Language,
  NAV_ITEMS,
  PROFILE,
  SectionId,
  UI_COPY,
} from '../data/portfolioData';

interface SidebarProps {
  lang: Language;
  activeSection: SectionId;
  onToggleLang: () => void;
  onNavigate: (id: SectionId) => void;
}

export function Sidebar({
  lang,
  activeSection,
  onToggleLang,
  onNavigate,
}: SidebarProps) {
  const isRtl = lang === 'fa';

  return (
    <>
      {/* Compact Mobile Top Bar (< lg), strictly single-row and under 15% mobile height */}
      <header
        dir={isRtl ? 'rtl' : 'ltr'}
        className="lg:hidden sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[#071418]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="font-display text-base font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            {PROFILE.name[lang]}
          </a>

          <nav
            aria-label={UI_COPY.navAria[lang]}
            className="hidden sm:flex items-center gap-5 text-xs font-medium text-[var(--text-secondary)]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--accent-turquoise)]'
                      : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label[lang]}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={UI_COPY.langSwitchAria[lang]}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)]"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-turquoise)]" />
            <span>{lang === 'fa' ? 'English' : 'فارسی'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Intro Header (scrolls naturally above content on mobile) */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="lg:hidden px-5 pt-10 pb-4 sm:px-8"
      >
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {PROFILE.name[lang]}
        </h1>
        <p className="mt-2 text-base font-medium text-[var(--accent-turquoise)]">
          {PROFILE.role[lang]}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          {PROFILE.tagline[lang]}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)]"
          >
            <Send className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Desktop Fixed/Sticky Left Column (Brittany Chiang inspired) */}
      <aside
        dir={isRtl ? 'rtl' : 'ltr'}
        className="hidden lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl xl:text-[2.75rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.15]">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-[var(--accent-turquoise-soft)] transition-colors"
                >
                  {PROFILE.name[lang]}
                </a>
              </h1>
              <h2 className="mt-3 text-lg font-medium text-[var(--accent-turquoise)] tracking-tight">
                {PROFILE.role[lang]}
              </h2>
            </div>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={UI_COPY.langSwitchAria[lang]}
              className="mt-1 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--accent-turquoise)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--accent-turquoise)]" />
              <span>{lang === 'fa' ? 'EN' : 'فارسی'}</span>
            </button>
          </div>

          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.tagline[lang]}
          </p>

          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {PROFILE.location[lang]}
          </p>

          {/* Sticky Vertical Navigation with classic Brittany Chiang expanding line indicator */}
          <nav
            aria-label={UI_COPY.navAria[lang]}
            className="mt-14"
          >
            <ul className="w-max space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      className="group flex min-h-[40px] items-center gap-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)] rounded"
                    >
                      <span
                        className={`h-px transition-all duration-200 motion-reduce:transition-none ${
                          isActive
                            ? 'w-14 bg-[var(--accent-turquoise)]'
                            : 'w-7 bg-[#29515a] group-hover:w-14 group-hover:bg-[var(--text-primary)]'
                        }`}
                      />
                      <span
                        className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                          isActive
                            ? 'text-[var(--text-primary)] font-semibold'
                            : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {item.label[lang]}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Social & Direct Links pinned to bottom of left column */}
        <ul
          aria-label="Social media"
          className="mt-8 flex items-center gap-5"
        >
          <li>
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              title="Telegram"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--accent-turquoise)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)]"
            >
              <Send className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--accent-turquoise)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)]"
            >
              <Github className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--accent-turquoise)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)]"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              title={PROFILE.email}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-surface)] hover:text-[var(--accent-turquoise)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)]"
            >
              <Mail className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </aside>
    </>
  );
}
