import { NavLink } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

export const Page = ({ children }) => <div className="mx-auto max-w-page px-5 sm:px-8">{children}</div>;

// Large heading at the top of every page except the home page.
export const PageHeader = ({ title, intro, tabs }) => (
  <div className="pb-10 pt-14 sm:pt-20">
    {tabs}
    <h1 className="mt-8 max-w-4xl text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
      {title}
    </h1>
    {intro && <p className="prose-body mt-6 text-[1.3rem] leading-[1.55] text-slate">{intro}</p>}
  </div>
);

// Sub-navigation for a section, e.g. Overview / Skills / Experience / Resume.
export const SectionTabs = ({ label, items }) => (
  <nav aria-label={label} className="max-w-full">
    <ul className="inline-flex max-w-full gap-1 overflow-x-auto whitespace-nowrap rounded-full border border-rule bg-paper-raised p-1 [scrollbar-width:none]">
      {items.map((item) => (
        <li key={item.label}>
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[0.92rem] text-slate transition-colors hover:text-ink"
            >
              {item.label}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <NavLink
              to={item.to}
              end
              className={({ isActive }) =>
                `inline-flex rounded-full px-4 py-1.5 text-[0.92rem] transition-colors ${
                  isActive ? 'bg-ink text-paper' : 'text-slate hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          )}
        </li>
      ))}
    </ul>
  </nav>
);

// A heading in the left column and content in the right, used for long-form sections.
export const Split = ({ title, children, id }) => (
  <section id={id} className="grid gap-6 border-t border-rule py-14 lg:grid-cols-12 lg:gap-10">
    <h2 className="text-[1.65rem] font-semibold leading-tight tracking-[-0.02em] text-ink lg:col-span-4">{title}</h2>
    <div className="lg:col-span-8">{children}</div>
  </section>
);

// Plain list of points with a short green rule as the marker.
export const PointList = ({ items, columns = 2 }) => (
  <ul className={`mt-6 grid gap-x-10 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-4 border-t border-rule py-4 font-serif text-[1.08rem] leading-relaxed text-ink/90">
        <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-ledger" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const aboutTabs = (resume) => (
  <SectionTabs
    label="About me"
    items={[
      { label: 'Overview', to: '/' },
      { label: 'Skills', to: '/about/skills' },
      { label: 'Experience', to: '/about/experience' },
      { label: 'Resume', href: resume },
    ]}
  />
);

export const publicationTabs = (
  <SectionTabs
    label="Publications"
    items={[
      { label: 'Articles', to: '/publications/articles' },
      { label: 'Books', to: '/publications/books' },
    ]}
  />
);

export const aiTabs = (
  <SectionTabs
    label="AI"
    items={[
      { label: 'Resources', to: '/ai/resources' },
      { label: 'News', to: '/ai/news' },
    ]}
  />
);

// A ruled list of outbound links, shared by Downloads, AI and Other.
export const LinkRows = ({ items, icon: Icon = ExternalLink }) => (
  <ul className="border-b border-rule">
    {items.map((item) => (
      <li key={item.href} className="border-t border-rule">
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid gap-2 py-6 sm:grid-cols-12 sm:gap-8"
        >
          <span className="text-xl font-medium tracking-tight text-ink group-hover:text-ledger sm:col-span-5">
            <span className="link-underline">{item.title}</span>
            <Icon className="ml-2 inline h-4 w-4 align-[-1px] text-slate group-hover:text-ledger" aria-hidden="true" />
          </span>
          <span className="font-serif text-[1.05rem] leading-relaxed text-slate sm:col-span-7">
            {item.description}
            {item.meta && <span className="mt-1 block font-sans text-sm text-slate/80">{item.meta}</span>}
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export const EmptyState = ({ title, children }) => (
  <div className="rounded-3xl border border-dashed border-rule bg-paper-raised/60 px-8 py-14 text-center">
    <p className="text-xl font-medium tracking-tight text-ink">{title}</p>
    <p className="mx-auto mt-3 max-w-md font-serif text-[1.08rem] leading-relaxed text-slate">{children}</p>
  </div>
);
