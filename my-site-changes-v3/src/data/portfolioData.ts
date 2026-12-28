export type Language = 'fa' | 'en';

export type SectionId = 'about' | 'projects' | 'blog' | 'contact';

export type ProjectCategory = 'all' | 'automation' | 'bots-ai' | 'web-backend';

export interface BilingualText {
  fa: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  image: string;
  imageAlt: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  stack: string[];
  highlights: {
    fa: string[];
    en: string[];
  };
  architectureNote: BilingualText;
  githubUrl: string;
  liveUrl?: string;
}

export interface BlogPost {
  id: string;
  date: BilingualText;
  readTime: BilingualText;
  topic: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  paragraphs: {
    fa: string[];
    en: string[];
  };
  codeSnippet?: {
    label: BilingualText;
    code: string;
  };
}

export const PROFILE = {
  name: {
    fa: 'علی رفیع',
    en: 'Ali Rafi',
  },
  role: {
    fa: 'برنامه‌نویس نرم‌افزار، وب ، هوش مصنوعی و اتوماسیون',
    en: 'Software Developer · AI & Automation',
  },
  tagline: {
    fa: 'چیزهای کاربردی می‌سازم، فرآیندها رو خودکار می‌کنم و دنبال راه‌هایی می‌گردم که هوش مصنوعی بتونه مشکلات واقعی رو حل کنه.',
    en: 'I build useful digital experiences, automate workflows, and explore how AI can solve real-world problems.',
  },
  location: {
    fa: 'ایران · ریموت',
    en: 'Remote · Open to interesting projects',
  },
  email: 'Ali.program1402@gmail.com',
  telegramHandle: '@Mrr_logic',
  telegramUrl: 'https://t.me/Mrr_logic',
  githubUrl: 'https://github.com/mr11logic',
  linkedinUrl: 'https://www.linkedin.com/in/ali-rafi-a03832446/',
};

export const NAV_ITEMS: { id: SectionId; label: BilingualText }[] = [
  { id: 'about', label: { fa: 'درباره من', en: 'About' } },
  { id: 'projects', label: { fa: 'پروژه‌ها', en: 'Projects' } },
  { id: 'blog', label: { fa: 'بلاگ', en: 'Blog' } },
  { id: 'contact', label: { fa: 'ارتباط با من', en: 'Contact' } },
];

export const ABOUT_CONTENT = {
  heading: {
    fa: 'درباره من',
    en: 'About',
  },
  paragraphs: {
    fa: [
      'من علی رفیع هستم، ۲۰ سالمه و دانشجوی رشته ریاضیات در دانشگاه صنعتی امیرکبیر. در کنار تحصیلات دانشگاهی، مسیر حرفه‌ای خودم رو در دنیای فناوری دنبال می‌کنم و در حال حاضر به‌عنوان کارآموز در شرکت کارزار فعالیت دارم. علاقه‌مندی من به یادگیری، تجربه‌کردن و مواجهه با چالش‌های جدید باعث شده همواره به دنبال گسترش دانش و توانایی‌هام باشم. و همواره تلاش می‌کنم مسیر رشد حرفه‌ای خودم رو ادامه بدم.',
      'به‌عنوان یه برنامه‌نویس، بیشترین لذت رو وقتی می‌برم که چند ابزار مختلف رو به هم وصل کنم تا یه مسئله واقعی و روزمره رو حل کنن. از نوشتن سرویس‌های پایدار با Python و Java گرفته تا طراحی رابط‌های ساده و تمیز وب با HTML، CSS و JavaScript.',
      'تخصص اصلی من کنار هم گذاشتن بات‌های تلگرامی، سناریوهای اتوماسیون در n8n و مدل‌های هوش مصنوعی (AI) هست؛ طوری که بدون پیچیدگی اضافه، سفارش‌ها، پشتیبانی، گزارش‌گیری یا پردازش فایل‌ها خودکار و دقیق انجام بشه.',
    ],
    en: [
      "I'm Ali Rafi, a 20-year-old Mathematics student at Amirkabir University of Technology. Alongside my academic studies, I'm pursuing my professional journey in the technology industry, currently working as a Developer Intern at Karzar. My passion for learning, exploring new ideas, and taking on challenges drives me to continuously expand my knowledge and skills. I'm always striving to grow professionally and take on new opportunities along the way.",
      'I am a developer who enjoys connecting different pieces of software to solve everyday operational problems. My work spans backend services in Python and Java, clean web interfaces built with HTML, CSS, and JavaScript, and automated pipelines.',
      'A big part of my focus is combining Telegram bots, n8n workflows, and practical AI integrations—helping teams automate support triage, notifications, data syncing, and document handling without over-engineering.',
    ],
  },
  skillsTitle: {
    fa: 'ابزارها و تکنولوژی‌هایی که باهاشون کار می‌کنم',
    en: 'Core Stack & Capabilities',
  },
  skillGroups: [
    {
      title: {
        fa: 'زبان‌ها و توسعه وب',
        en: 'Languages & Web',
      },
      items: ['C', 'Python', 'Java', 'C++', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    },
    {
      title: {
        fa: 'اتوماسیون و تلگرام',
        en: 'Automation & Telegram',
      },
      items: ['n8n Workflows', 'Telegram Bot API', 'Webhooks', 'Scheduled Jobs', 'AI Automation'],
    },
    {
      title: {
        fa: 'هوش مصنوعی و یکپارچه‌سازی',
        en: 'AI & Integration',
      },
      items: [
        'LLM Workflows',
        'AI Agents Development',
        'Prompt Engineering',
        'Chatbot Development',
        'CRM Automation',
        'Data Processing & Automation',
        'Vibe Coding',
      ],
    },
  ],
  principlesTitle: {
    fa: 'روش کار من در پروژه‌ها',
    en: 'How I Approach Building',
  },
  principles: [
    {
      title: {
        fa: 'نوآوری',
        en: 'Innovation',
      },
      description: {
        fa: '',
        en: '',
      },
    },
    {
      title: {
        fa: 'انعطاف‌پذیری و قابلیت توسعه‌پذیری',
        en: 'Flexibility & Scalability',
      },
      description: {
        fa: '',
        en: '',
      },
    },
  ],
};

export const PROJECT_FILTERS: { id: ProjectCategory; label: BilingualText }[] = [
  { id: 'all', label: { fa: 'همه', en: 'All' } },
  { id: 'bots-ai', label: { fa: 'بات و AI', en: 'Bots & AI' } },
  { id: 'automation', label: { fa: 'اتوماسیون n8n', en: 'n8n Automation' } },
  { id: 'web-backend', label: { fa: 'وب و بک‌اند', en: 'Web & Backend' } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'telegram-support-bot',
    category: 'bots-ai',
    year: '2026',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_telegram_bot_1796843322976.jpg`,
    imageAlt: {
      fa: 'رابط کاربری بات تلگرام روی موبایل در محیط کاری مینیمال',
      en: 'Smartphone displaying a dark teal messaging bot interface beside a mechanical keyboard',
    },
    title: {
      fa: 'بات هوشمند پشتیبانی تلگرام',
      en: 'AI-Powered Telegram Support Bot',
    },
    summary: {
      fa: 'بات تلگرامی طراحی شده توسط n8n و JavaScript که سوال‌های پرتکرار کاربران رو با AI جواب می‌ده، وضعیت سفارش رو از API می‌خونه و موارد پیچیده رو مستقیم به اپراتور یا بخش ثبت تیکت ارجاع می‌ده.',
      en: 'An intelligent Telegram support bot developed using n8n and JavaScript, designed to answer frequently asked user questions with AI, retrieve order statuses through APIs, and automatically escalate complex inquiries to human operators or the ticketing system.',
    },
    stack: ['Telegram Bot API', 'AI', 'n8n', 'Webhooks', 'JavaScript'],
    highlights: {
      fa: [
        'پاسخ‌دهی خودکار به سوالات متداول با حفظ لحن طبیعی و دقیق',
        'ارسال خلاصه مکالمه به گروه ادمین‌ها هنگام نیاز به پیگیری انسانی',
      ],
      en: [
        'Automated FAQ replies with context-aware guardrails',
        'Clean conversation summary forwarded to staff when escalation is needed',
      ],
    },
    architectureNote: {
      fa: 'پیام‌ها از طریق وب‌هوک دریافت می‌شن؛ Python مدیریت نشست و استعلام دیتابیس رو انجام می‌ده و سناریوی n8n نوتیفیکیشن‌های ادمین رو ارسال می‌کنه.',
      en: 'Updates arrive via webhook into a Python service managing conversation state, while n8n handles downstream notifications and CRM logging.',
    },
    githubUrl: 'https://github.com',
  },
  {
    id: 'n8n-lead-pipeline',
    category: 'automation',
    year: '2026',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_n8n_automation_1796843321598.jpg`,
    imageAlt: {
      fa: 'نمای ایزومتریک از گره‌های متصل اتوماسیون n8n در رنگ سبزآبی تیره',
      en: 'Isometric visualization of modular dark teal automation workflow nodes connected by turquoise lines',
    },
    title: {
      fa: 'سیستم دریافت فرم و نوتیفیکیشن فوری تلگرام با n8n',
      en: 'n8n Lead Routing & Instant Telegram Alert Pipeline',
    },
    summary: {
      fa: 'جریان کاری خودکار در n8n که پیام‌های فرم وب‌سایت رو اعتبارسنجی می‌کنه، در شیت یا دیتابیس ذخیره می‌کنه و همون لحظه با دکمه پاسخ سریع به تلگرام می‌فرسته.',
      en: 'An n8n orchestration pipeline that validates web form submissions, logs leads automatically, and delivers formatted Telegram alerts within seconds.',
    },
    stack: ['n8n', 'JavaScript', 'Webhooks', 'Telegram API'],
    highlights: {
      fa: [
        'جلوگیری از پیام‌های اسپم با بررسی فیلدها در نود JavaScript',
        'ذخیره خودکار اطلاعات متقاضیان با زمان ثبت دقیق',
        'ارسال نوتیفیکیشن خوانا در تلگرام برای پیگیری سریع‌تر از یک دقیقه',
      ],
      en: [
        'JavaScript code node for payload sanitization and spam filtering',
        'Automatic structured archival with timestamps',
        'Readable Telegram alert formatting with direct reply handles',
      ],
    },
    architectureNote: {
      fa: 'دقیقاً مشابه همون سازوکاری که در بخش «ارتباط با من» همین سایت پیاده‌سازی شده: درخواست از بک‌اند امن عبور می‌کنه و به Webhook اختصاصی n8n می‌رسه.',
      en: 'Uses the exact pattern powering this site’s contact form: a validated server proxy forwards clean JSON to an authenticated n8n Webhook node.',
    },
    githubUrl: 'https://github.com',
  },
  {
    id: 'java-inventory-api',
    category: 'web-backend',
    year: '2025',
    image: `${import.meta.env.BASE_URL}src/assets/images/project_backend_java_1796843321765.jpg`,
    imageAlt: {
      fa: 'سخت‌افزار سرور و مانیتور با نمودارهای معماری بک‌اند در طیف سبزآبی',
      en: 'Brushed aluminum server modules next to a monitor displaying clean teal architectural grid lines',
    },
    title: {
      fa: 'سرویس مدیریت موجودی و پنل وب گزارش‌گیری',
      en: 'Inventory Service & Web Reporting Dashboard',
    },
    summary: {
      fa: 'بک‌اند ساختاریافته با Java برای ثبت تراکنش‌های انبار و یک داشبورد وب سبک با HTML، CSS و JavaScript برای مشاهده موجودی و هشدار اتمام کالا.',
      en: 'A structured Java backend handling stock transactions paired with a lightweight HTML, CSS, and JavaScript dashboard for real-time stock checks.',
    },
    stack: ['Java', 'HTML', 'CSS', 'JavaScript', 'REST API'],
    highlights: {
      fa: [
        'طراحی APIهای تمیز و قابل توسعه برای ثبت ورود و خروج کالا',
        'رابط وب سریع بدون وابستگی‌های سنگین و سازگار با موبایل',
        'خروجی خودکار گزارش روزانه و هشدار کاهش موجودی',
      ],
      en: [
        'Clean REST endpoints for atomic stock updates and audit trails',
        'Zero-bloat responsive web interface built with modern CSS and JS',
        'Low-stock threshold triggers ready for webhook alerts',
      ],
    },
    architectureNote: {
      fa: 'بخش پردازش تراکنش‌ها در Java پیاده شده تا دقت داده‌ها حفظ بشه و فرانت‌اند با Fetch API مستقیماً داده‌های لحظه‌ای رو نمایش می‌ده.',
      en: 'Core business rules run in Java for type-safe reliability while the browser UI stays fast and minimal.',
    },
    githubUrl: 'https://github.com',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'n8n-telegram-contact-form',
    date: { fa: 'آذر ۱۴۰۵', en: 'Dec 2026' },
    readTime: { fa: '۴ دقیقه مطالعه', en: '4 min read' },
    topic: { fa: 'n8n و اتوماسیون', en: 'n8n & Automation' },
    title: {
      fa: 'چطور فرم سایت رو با n8n به تلگرام وصل کنیم؟',
      en: 'Wiring a Website Contact Form to Telegram via n8n',
    },
    excerpt: {
      fa: 'ساده‌ترین معماری امن برای اینکه هر وقت کسی فرم سایت شما رو پر کرد، همون لحظه پیامش روی تلگرام بیاد و آیدی‌اش رو داشته باشید.',
      en: 'A clean, secure pattern to forward portfolio inquiries straight to your Telegram in seconds without exposing webhook secrets in the browser.',
    },
    paragraphs: {
      fa: [
        'وقتی یه نفر توی سایت شخصی‌تون پیام می‌ذاره، معمولاً دوست ندارید هر روز ایمیل یا پنل دیتابیس چک کنید. بهترین راه اینه که پیام همون لحظه روی تلگرام بیاد تا بتونید سریع با خود کاربر چت کنید.',
        'برای اینکه آدرس Webhook تلگرام یا n8n توی کد فرانت‌اند لو نره و اسپمرها سوءاستفاده نکنن، فرم مرورگر درخواست رو به یه مسیر ساده روی سرور خودمون (/api/contact) می‌فرسته. سرور متن رو تمیز و اعتبارسنجی می‌کنه و بعد با متد POST به نود Webhook در n8n می‌فرسته.',
        'داخل n8n هم کافیه فقط دو نود بذارید: اول یک Webhook با متد POST و بعد یک نود Telegram (عملیات Send Message) که فیلدهای name، contact و message رو مرتب کنار هم بذاره و براتون بفرسته.',
      ],
      en: [
        'When someone reaches out on your personal site, checking an email inbox or admin panel days later kills momentum. Routing inquiries straight to Telegram lets you reply in seconds.',
        'To keep your n8n webhook URL private and prevent browser-side abuse, the contact form posts to a lightweight backend route (/api/contact). The server validates length and fields, then forwards a clean JSON payload to your N8N_WEBHOOK_URL.',
        'Inside n8n, you only need two nodes: a POST Webhook trigger connected directly to a Telegram Send Message node formatting the visitor’s name, handle, and note.',
      ],
    },
    codeSnippet: {
      label: {
        fa: 'نمونه خروجی JSON ارسالی به Webhook در n8n',
        en: 'Sample JSON payload delivered to your n8n Webhook',
      },
      code: `{
  "source": "personal-portfolio",
  "name": "Sara",
  "contact": "@sara_dev",
  "message": "Hi! Interested in a Telegram + n8n automation.",
  "lang": "en"
}`,
    },
  },
  {
    id: 'practical-ai-workflows',
    date: { fa: 'آذر ۱۴۰۵', en: 'Dec 2026' },
    readTime: { fa: '۴ دقیقه مطالعه', en: '4 min read' },
    topic: { fa: 'هوش مصنوعی', en: 'Applied AI' },
    title: {
      fa: 'اضافه کردن AI به پروژه‌ها بدون پیچیدگی اضافه',
      en: 'Adding Practical AI to Workflows Without Over-Engineering',
    },
    excerpt: {
      fa: 'همه پروژه‌ها نیاز به ایجنت‌های پیچیده ندارن؛ گاهی یک پرامپت دقیق در کنار یک جریان کاری ساده در n8n بهترین نتیجه رو می‌ده.',
      en: 'Not every problem needs an autonomous agent. Often a focused prompt inside a deterministic workflow delivers far better reliability.',
    },
    paragraphs: {
      fa: [
        'این روزها خیلی راحت می‌شه توی دام پیچیده کردن سیستم‌های AI افتاد. اما تجربه نشون داده جاهایی که وظیفه مدل کاملاً مشخصه — مثل دسته‌بندی پیام، خلاصه‌سازی یا استخراج اطلاعات ساختاریافته — خروجی به‌شدت قابل اتکاتر می‌شه.',
        'ترکیب جریان‌های قطعی (مثل شروط ساده در n8n یا کد Python) با مراحل هوشمند AI باعث می‌شه هزینه API پایین بمونه و رفتار سیستم همیشه قابل پیش‌بینی باشه.',
      ],
      en: [
        'It is tempting to build complex multi-agent chains for every task, yet in production, smaller deterministic steps paired with focused AI calls are far easier to trust.',
        'Using AI strictly where language understanding helps—classification, summarization, structured extraction—while keeping routing and validation in code or n8n keeps costs low and results consistent.',
      ],
    },
  },
];

export const UI_COPY = {
  navAria: {
    fa: 'منوی بخش‌های صفحه',
    en: 'In-page jump links',
  },
  langSwitch: {
    fa: 'EN',
    en: 'فا',
  },
  langSwitchAria: {
    fa: 'تغییر زبان به انگلیسی',
    en: 'Switch language to Persian',
  },
  projectsHeading: {
    fa: 'پروژه‌های منتخب',
    en: 'Selected Projects',
  },
  viewDetails: {
    fa: 'مشاهده جزئیات',
    en: 'View details',
  },
  blogHeading: {
    fa: 'یادداشت‌ها و بلاگ',
    en: 'Writing & Notes',
  },
  readArticle: {
    fa: 'خواندن مطلب',
    en: 'Read article',
  },
  contactHeading: {
    fa: 'ارتباط با من',
    en: 'Get in Touch',
  },
  contactIntro: {
    fa: 'اگر ایده‌ای برای بات تلگرام، اتوماسیون n8n یا یک پروژه وب و بک‌اند دارید، هم می‌تونید مستقیم پیام بدید و هم از طریق این فرم کوتاه بهم خبر بدید تا همون لحظه روی تلگرام نوتیفش برام بیاد.',
    en: 'Have an idea for a Telegram bot, an n8n workflow, or a web/backend project? Message me directly or drop a quick note below—it triggers an instant notification in my Telegram so I can write you back.',
  },
  directChannelsTitle: {
    fa: 'راه‌های ارتباط مستقیم',
    en: 'Direct Channels',
  },
  copyEmail: {
    fa: 'کپی ایمیل',
    en: 'Copy email',
  },
  copiedEmail: {
    fa: 'کپی شد',
    en: 'Copied',
  },
  telegramDirect: {
    fa: 'پیام در تلگرام',
    en: 'Message on Telegram',
  },
  formTitle: {
    fa: 'ارسال نوتیف به تلگرام من',
    en: 'Send a notification to my Telegram',
  },
  formSubtitle: {
    fa: 'فقط سه فیلد کوتاه پر کنید؛ پیام مستقیم به تلگرامم ارسال می‌شه.',
    en: 'Three quick fields—your message routes straight to my Telegram.',
  },
  fieldName: {
    fa: 'نام شما',
    en: 'Your name',
  },
  placeholderName: {
    fa: 'مثلاً علی رضایی',
    en: 'e.g. Alex Morgan',
  },
  fieldContact: {
    fa: 'آیدی تلگرام یا راه ارتباطی',
    en: 'Telegram handle or email',
  },
  placeholderContact: {
    fa: 'مثلاً @ali_dev یا ایمیل',
    en: 'e.g. @alex_dev or email',
  },
  fieldMessage: {
    fa: 'پیام کوتاه',
    en: 'Short note',
  },
  placeholderMessage: {
    fa: 'بنویسید چطور می‌تونم کمکتون کنم...',
    en: 'Tell me what you are looking to build...',
  },
  submitButton: {
    fa: 'ارسال',
    en: 'Send',
  },
  sendingButton: {
    fa: 'در حال ارسال...',
    en: 'Sending...',
  },
  successLive: {
    fa: 'پیام شما ارسال شد و نوتیفش توی تلگرام برام اومد. خیلی زود بهتون پیام می‌دم.',
    en: 'Sent! Your note just landed in my Telegram—I will message you back soon.',
  },
  successPreview: {
    fa: 'فرم با موفقیت تست شد (حالت پیش‌نمایش). برای دریافت واقعی پیام‌ها در تلگرام، کافیست N8N_WEBHOOK_URL را در تنظیمات سرور قرار دهید.',
    en: 'Preview test succeeded! Add your N8N_WEBHOOK_URL in server environment variables to deliver live alerts to your Telegram.',
  },
  sendAnother: {
    fa: 'ارسال پیام جدید',
    en: 'Send another note',
  },
  footerNote: {
    fa: 'طراحی و توسعه با تمرکز بر سادگی، سرعت و اتوماسیون.',
    en: 'Built with clean code, Dark Teal tones, and n8n automation.',
  },
  closeModal: {
    fa: 'بستن',
    en: 'Close',
  },
  architectureLabel: {
    fa: 'نکته معماری',
    en: 'Architecture Note',
  },
  highlightsLabel: {
    fa: 'نکات کلیدی',
    en: 'Key Highlights',
  },
  codeCopy: {
    fa: 'کپی کد',
    en: 'Copy',
  },
  codeCopied: {
    fa: 'کپی شد',
    en: 'Copied',
  },
};
