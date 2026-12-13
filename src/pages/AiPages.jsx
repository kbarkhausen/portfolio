import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Page, PageHeader, LinkRows, EmptyState, aiTabs } from '../components/layout/PageParts';
import { aiResources } from '../data/aiResources';

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const isWebUrl = (value) => {
  try {
    const { protocol } = new URL(value);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
};

/* ---------- Resources ---------- */

const headingStyles = [
  'text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]',
  'text-[1.45rem] font-semibold tracking-[-0.02em]',
  'text-[1.15rem] font-medium tracking-tight',
];

const Category = ({ category, level = 0, idPrefix = '' }) => {
  const id = `${idPrefix}${slug(category.title)}`;
  const Heading = `h${Math.min(level + 2, 6)}`;
  const links = (category.links || []).filter((link) => isWebUrl(link.href));
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={level === 0 ? 'scroll-mt-24 border-t border-ink pt-8' : 'mt-10 border-l border-rule pl-5 sm:pl-8'}
    >
      <Heading id={`${id}-title`} className={`${headingStyles[Math.min(level, 2)]} text-ink`}>
        {category.title}
      </Heading>
      {category.description && (
        <p className="mt-2 max-w-[64ch] font-serif text-[1.1rem] leading-relaxed text-slate">{category.description}</p>
      )}
      {links.length > 0 && (
        <div className="mt-5">
          <LinkRows items={links} />
        </div>
      )}
      {(category.categories || []).map((child) => (
        <Category key={child.title} category={child} level={level + 1} idPrefix={`${id}--`} />
      ))}
    </section>
  );
};

export const AiResourcesPage = () => (
  <Page>
    <PageHeader
      tabs={aiTabs}
      title="AI resources"
      intro="Important links across the AI industry, organized by topic."
    />
    {aiResources.length ? (
      <div className="grid gap-12 lg:grid-cols-12">
        {aiResources.length > 1 && (
          <nav aria-label="Topics" className="lg:col-span-3">
            <ul className="space-y-1 lg:sticky lg:top-24">
              {aiResources.map((category) => (
                <li key={category.title}>
                  <a href={`#${slug(category.title)}`} className="link-underline text-slate hover:text-ink">
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className={`space-y-16 ${aiResources.length > 1 ? 'lg:col-span-9' : 'lg:col-span-12'}`}>
          {aiResources.map((category) => (
            <Category key={category.title} category={category} />
          ))}
        </div>
      </div>
    ) : (
      <EmptyState title="The list is being compiled">
        Links to AI research, tools, and industry organizations will appear here soon.
      </EmptyState>
    )}
  </Page>
);

/* ---------- News ---------- */

// Updated by an AI agent: it rewrites public/data/ai-news.json. Format:
// { "updated": "2026-12-13T09:00:00Z",
//   "items": [ { "title", "url", "source", "date": "2026-12-13", "summary", "tags": ["..."] } ] }
const NEWS_URL = '/data/ai-news.json';

const dayFormat = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const stampFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short' });

const parseDay = (value) => {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? new Date(`${value}T12:00:00`) : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

const groupByDay = (items) => {
  const groups = new Map();
  items
    .slice()
    .sort((a, b) => (parseDay(b.date)?.getTime() || 0) - (parseDay(a.date)?.getTime() || 0))
    .forEach((item) => {
      const day = parseDay(item.date);
      const key = day ? dayFormat.format(day) : 'Undated';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });
  return [...groups.entries()];
};

const useNews = () => {
  const [state, setState] = useState({ status: 'loading', items: [], updated: null });
  useEffect(() => {
    let cancelled = false;
    fetch(NEWS_URL, { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const items = (Array.isArray(data?.items) ? data.items : []).filter(
          (item) => item && typeof item.title === 'string' && item.title.trim() && isWebUrl(item.url)
        );
        setState({ status: 'ready', items, updated: data?.updated ? new Date(data.updated) : null });
      })
      .catch(() => !cancelled && setState({ status: 'error', items: [], updated: null }));
    return () => {
      cancelled = true;
    };
  }, []);
  return state;
};

const NewsItem = ({ item }) => (
  <li className="border-t border-rule">
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block py-6">
      <span className="block text-[1.3rem] font-medium leading-snug tracking-tight text-ink group-hover:text-ledger">
        <span className="link-underline">{item.title}</span>
        <ExternalLink className="ml-2 inline h-4 w-4 align-[-1px] text-slate group-hover:text-ledger" aria-hidden="true" />
      </span>
      {item.source && <span className="mt-1 block text-[0.95rem] text-ledger">{item.source}</span>}
      {item.summary && (
        <span className="mt-2 block max-w-[68ch] font-serif text-[1.08rem] leading-relaxed text-slate">{item.summary}</span>
      )}
      {Array.isArray(item.tags) && item.tags.length > 0 && (
        <span className="mt-3 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-ledger-soft px-2.5 py-0.5 text-[0.82rem] text-ledger">
              {tag}
            </span>
          ))}
        </span>
      )}
    </a>
  </li>
);

export const AiNewsPage = () => {
  const { status, items, updated } = useNews();
  const validUpdated = updated && !Number.isNaN(updated.getTime());

  return (
    <Page>
      <PageHeader
        tabs={aiTabs}
        title="AI news"
        intro="The developments in AI worth knowing about, gathered and summarized by an AI agent."
      />
      {validUpdated && status === 'ready' && items.length > 0 && (
        <p className="-mt-4 mb-8 text-slate">Last updated {stampFormat.format(updated)}</p>
      )}

      {status === 'loading' && <p className="text-slate">Loading the latest news…</p>}

      {status === 'error' && (
        <EmptyState title="News couldn't be loaded">
          The news feed didn't respond. Refresh the page to try again.
        </EmptyState>
      )}

      {status === 'ready' && items.length === 0 && (
        <EmptyState title="No news yet">
          Stories will appear here once the news agent publishes its first update.
        </EmptyState>
      )}

      {status === 'ready' && items.length > 0 && (
        <div className="space-y-14">
          {groupByDay(items).map(([day, dayItems]) => (
            <section key={day} className="grid gap-4 lg:grid-cols-12 lg:gap-10">
              <h2 className="tabular text-[1.05rem] font-medium text-ink lg:col-span-3 lg:pt-6">{day}</h2>
              <ul className="border-b border-rule lg:col-span-9">
                {dayItems.map((item) => (
                  <NewsItem key={item.url} item={item} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </Page>
  );
};
