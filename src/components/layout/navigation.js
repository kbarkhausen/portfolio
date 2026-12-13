import { profile } from '../../data/site';

// Top toolbar structure. An item with `children` opens a menu; `external` links open the file or site directly.
export const navigation = [
  {
    label: 'About me',
    base: ['/', '/about'],
    children: [
      { label: 'Overview', to: '/', description: 'Background, focus and approach' },
      { label: 'Skills', to: '/about/skills', description: 'Core competencies and technologies' },
      { label: 'Experience', to: '/about/experience', description: 'Roles from 1998 to today' },
      { label: 'Resume', href: profile.resume, external: true, description: 'Download the PDF' },
    ],
  },
  {
    label: 'Publications',
    base: ['/publications'],
    children: [
      { label: 'Articles', to: '/publications/articles', description: 'Writing on AI and engineering' },
      { label: 'Books', to: '/publications/books', description: 'Free and Amazon titles' },
    ],
  },
  { label: 'Downloads', to: '/downloads' },
  {
    label: 'AI',
    base: ['/ai'],
    children: [
      { label: 'Resources', to: '/ai/resources', description: 'Important AI industry links' },
      { label: 'News', to: '/ai/news', description: 'Latest AI news, updated automatically' },
    ],
  },
  // Hidden from the menu for now. The page still works at /other; uncomment to show it again.
  // { label: 'Other', to: '/other' },
];

export const isInSection = (item, pathname) =>
  item.base.some((base) => (base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(`${base}/`)));

// Where clicking a top-level item goes: its own page, or the first page in its menu.
export const defaultPath = (item) => item.to || item.children.find((child) => child.to).to;
