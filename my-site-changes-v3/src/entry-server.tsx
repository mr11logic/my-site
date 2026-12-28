import { renderToString } from 'react-dom/server';
import App from './App';
import { BLOG_POSTS, PROFILE, UI_COPY } from './data/portfolioData';

const name = PROFILE.name.fa;

export const pages = [
  {
    path: '',
    title: `${name} | ${PROFILE.role.fa}`,
    description: `وب‌سایت شخصی ${name} (Ali Rafi)، دانشجوی ریاضیات دانشگاه صنعتی امیرکبیر و کارآموز برنامه‌نویسی در کارزار.`,
  },
  {
    path: 'projects/',
    title: `${UI_COPY.projectsHeading.fa} | ${name}`,
    description: `پروژه‌های ${name}: بات تلگرام، اتوماسیون n8n و توسعه وب و بک‌اند.`,
  },
  {
    path: 'blog/',
    title: `${UI_COPY.blogHeading.fa} | ${name}`,
    description: `یادداشت‌های فنی ${name} درباره n8n، اتوماسیون و هوش مصنوعی کاربردی.`,
  },
  ...BLOG_POSTS.map((post) => ({
    path: `blog/${post.id}/`,
    title: `${post.title.fa} | ${name}`,
    description: post.excerpt.fa,
  })),
];

export const render = (path: string) =>
  renderToString(<App path={`${import.meta.env.BASE_URL}${path}`} />);
