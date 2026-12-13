import { ExternalLink } from 'lucide-react';
import { Page, PageHeader, publicationTabs } from '../components/layout/PageParts';

const articles = [
  {
    title: "In 2026, Great Developers Don't Write More Code — They Deliver More Value",
    url: 'https://www.linkedin.com/pulse/2026-great-developers-dont-write-more-code-deliver-klaus-barkhausen-gt34e',
    date: 'March 2026',
    description: "If you're still hiring developers the way you did in 2016, you're quietly sabotaging your own AI strategy.",
  },
  {
    title: 'Stop Shipping Guesswork: Why Specification-First Beats Ultra-Rapid MVPs in the AI Era',
    url: 'https://www.linkedin.com/pulse/stop-shipping-guesswork-why-specification-first-beats-barkhausen-jtqle',
    date: 'February 2026',
    description: 'Why specification-first development outperforms rapid prototyping when working with AI tools.',
  },
  {
    title: 'How AI Is Changing the Way We Write Code: Lessons from Real Projects',
    url: 'https://www.linkedin.com/pulse/how-ai-changing-way-we-write-code-lessons-from-real-klaus-barkhausen-aqowe',
    date: 'January 2026',
    description:
      'Exploring the benefits and limitations of AI tools in software development, with lessons learned from real projects.',
  },
];

const ArticlesPage = () => (
  <Page>
    <PageHeader
      tabs={publicationTabs}
      title="Articles"
      intro="Insights on AI-powered development, software architecture, and the future of engineering leadership."
    />

    <ul className="border-b border-rule">
      {articles.map((article) => (
        <li key={article.url} className="border-t border-rule">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-3 py-10 lg:grid-cols-12 lg:gap-10"
          >
            <span className="tabular text-slate lg:col-span-3 lg:pt-2">{article.date}</span>
            <span className="lg:col-span-9">
              <span className="block text-[clamp(1.45rem,2.4vw,1.95rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink transition-colors group-hover:text-ledger">
                {article.title}
                <ExternalLink className="ml-2 inline h-5 w-5 align-[-2px] text-slate group-hover:text-ledger" aria-hidden="true" />
              </span>
              <span className="mt-3 block max-w-[64ch] font-serif text-[1.12rem] leading-relaxed text-slate">
                {article.description}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>

    <div className="mt-10">
      <a
        href="https://www.linkedin.com/in/klausbarkhausen/recent-activity/articles/"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
      >
        View all articles on LinkedIn
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </Page>
);

export default ArticlesPage;
