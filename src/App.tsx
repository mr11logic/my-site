import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Layers } from 'lucide-react';
import {
  ABOUT_CONTENT,
  BLOG_POSTS,
  BlogPost,
  Language,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SectionId,
  UI_COPY,
} from './data/portfolioData';
import { Sidebar } from './components/Sidebar';
import { ProjectModal } from './components/ProjectModal';
import { BlogModal } from './components/BlogModal';
import { ContactForm } from './components/ContactForm';

function ProjectThumbnail({
  project,
  lang,
}: {
  project: ProjectItem;
  lang: Language;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-gradient-to-br from-[#0d272e] to-[#071418]">
        <Layers className="h-6 w-6 text-[var(--accent-turquoise)]" />
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt[lang]}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[4/3] w-full rounded-lg border border-[var(--border-subtle)] object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
    />
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio_lang');
      return saved === 'en' ? 'en' : 'fa';
    } catch {
      return 'fa';
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  // Sync HTML lang/dir attributes and page title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? `${PROFILE.name.fa} | ${PROFILE.role.fa}`
        : `${PROFILE.name.en} | ${PROFILE.role.en}`;
    try {
      window.localStorage.setItem('portfolio_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Subtle Brittany-Chiang-style ambient cursor glow in Dark Teal
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      setPointer({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Track active section while scrolling the right column
  useEffect(() => {
    const sectionIds: SectionId[] = ['about', 'projects', 'blog', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const handleNavigate = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Ambient cursor spotlight on desktop */}
      {pointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 hidden lg:block transition-opacity duration-300"
          style={{
            background: `radial-gradient(640px at ${pointer.x}px ${pointer.y}px, rgba(45, 212, 191, 0.075), transparent 80%)`,
          }}
        />
      )}

      {/* Keep left sticky column on physical left and right scrolling column on physical right in both languages */}
      <div
        dir="ltr"
        className="relative z-20 mx-auto max-w-6xl lg:flex lg:justify-between lg:gap-12 lg:px-12"
      >
        <Sidebar
          lang={lang}
          activeSection={activeSection}
          onToggleLang={toggleLanguage}
          onNavigate={handleNavigate}
        />

        <main
          dir={lang === 'fa' ? 'rtl' : 'ltr'}
          className="px-5 pt-8 pb-20 sm:px-8 lg:w-[56%] lg:px-0 lg:py-24"
        >
          {/* 1. ABOUT SECTION */}
          <section id="about" className="scroll-mt-24">
            <h2 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] lg:sr-only">
              {ABOUT_CONTENT.heading[lang]}
            </h2>

            <div className="mt-4 lg:mt-0 space-y-4">
              {ABOUT_CONTENT.paragraphs[lang].map((text, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.8] text-[var(--text-secondary)]"
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Clean Stack Breakdown without pill enclosures */}
            <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
              <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {ABOUT_CONTENT.skillsTitle[lang]}
              </h3>

              <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                {ABOUT_CONTENT.skillGroups.map((group) => (
                  <div
                    key={group.title.en}
                    className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="text-xs font-medium text-[var(--accent-turquoise)] shrink-0">
                      {group.title[lang]}
                    </span>
                    <span
                      dir="ltr"
                      className="text-sm text-[var(--text-secondary)] sm:text-end"
                    >
                      {group.items.join(' · ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Concise Engineering Approach */}
            <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
              <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {ABOUT_CONTENT.principlesTitle[lang]}
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {ABOUT_CONTENT.principles.map((item) => (
                  <div
                    key={item.title.en}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                  >
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.title[lang]}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. PROJECTS SECTION */}
          <section id="projects" className="mt-24 scroll-mt-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                {UI_COPY.projectsHeading[lang]}
              </h2>

              {/* Functional interactive category tabs */}
              <div
                role="tablist"
                aria-label={UI_COPY.projectsHeading[lang]}
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
              >
                {PROJECT_FILTERS.map((tab) => {
                  const active = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#14b8a6] text-[#051215] font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 space-y-5">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group block w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-4 sm:p-5 text-start transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)] cursor-pointer"
                >
                  <div className="grid gap-4 sm:grid-cols-[150px_1fr] sm:items-start">
                    <div className="w-full sm:w-[150px]">
                      <ProjectThumbnail project={project} lang={lang} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-turquoise)] leading-snug">
                          {project.title[lang]}
                        </h3>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-turquoise)]" />
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary[lang]}
                      </p>

                      {/* Clean unboxed inline stack metadata */}
                      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                        <span className="tabular-nums text-[var(--accent-turquoise)]">
                          {project.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span dir="ltr">{project.stack.join(' · ')}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 3. BLOG SECTION */}
          <section id="blog" className="mt-24 scroll-mt-24">
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {UI_COPY.blogHeading[lang]}
            </h2>

            <div className="mt-6 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {BLOG_POSTS.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="group block w-full py-5 text-start transition-colors duration-150 hover:bg-[var(--bg-surface)]/45 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-turquoise)] cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--accent-turquoise)]">
                      {post.topic[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime[lang]}</span>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-turquoise)] leading-snug">
                      {post.title[lang]}
                    </h3>
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-turquoise)]" />
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt[lang]}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* 4. CONTACT SECTION (Direct + n8n -> Telegram) */}
          <section id="contact" className="mt-24 scroll-mt-24">
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {UI_COPY.contactHeading[lang]}
            </h2>

            <p className="mt-3 text-[15px] leading-[1.8] text-[var(--text-secondary)]">
              {UI_COPY.contactIntro[lang]}
            </p>

            <div className="mt-7">
              <ContactForm lang={lang} />
            </div>
          </section>

          {/* Quiet Editorial Footer */}
          <footer className="mt-20 border-t border-[var(--border-subtle)] pt-8 text-xs text-[var(--text-muted)] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>{UI_COPY.footerNote[lang]}</p>
            <p className="tabular-nums">
              © {new Date().getFullYear()} {PROFILE.name[lang]}
            </p>
          </footer>
        </main>
      </div>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
      <BlogModal
        post={selectedPost}
        lang={lang}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}
