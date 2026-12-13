import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { Page, PageHeader } from '../components/layout/PageParts';
import { profile } from '../data/site';

const linkedin = profile.socials.find((s) => s.label === 'LinkedIn');

const methods = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, icon: Phone, tabular: true },
  {
    label: 'LinkedIn',
    value: linkedin.href.replace(/^https?:\/\/(www\.)?/, ''),
    href: linkedin.href,
    icon: Linkedin,
    external: true,
  },
  { label: 'Location', value: profile.location, icon: MapPin },
];

const ContactPage = () => (
  <Page>
    <PageHeader
      title="Get in touch"
      intro="Whether it's an AI initiative, a speaking invitation, or a question about one of my books, I'd be glad to hear from you."
    />

    <dl className="border-b border-rule">
      {methods.map(({ label, value, href, icon: Icon, external, tabular }) => (
        <div key={label} className="grid items-center gap-2 border-t border-rule py-7 sm:grid-cols-12 sm:gap-8">
          <dt className="flex items-center gap-3 text-slate sm:col-span-3">
            <Icon className="h-5 w-5 text-ledger" aria-hidden="true" />
            <span className="font-serif text-[1.1rem] italic">{label}</span>
          </dt>
          <dd className="min-w-0 sm:col-span-9">
            {href ? (
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`link-underline break-words text-[clamp(1.4rem,3vw,2.1rem)] font-medium tracking-[-0.02em] text-ink transition-colors hover:text-ledger ${
                  tabular ? 'tabular' : ''
                }`}
              >
                {value}
              </a>
            ) : (
              <span className="text-[clamp(1.4rem,3vw,2.1rem)] font-medium tracking-[-0.02em] text-ink">{value}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  </Page>
);

export default ContactPage;
