import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import { Page, PageHeader, LinkRows, EmptyState } from '../components/layout/PageParts';
import { downloads, otherLinks } from '../data/site';

export const DownloadsPage = () => (
  <Page>
    <PageHeader title="Downloads" intro="Software and tools I've built and share for others to use." />
    {downloads.length ? (
      <LinkRows items={downloads} icon={Download} />
    ) : (
      <EmptyState title="Nothing to download yet">
        Software I share will be listed here, with a short description of what each tool does.
      </EmptyState>
    )}
  </Page>
);

export const OtherPage = () => (
  <Page>
    <PageHeader title="Other" intro="Miscellaneous links and assets that don't fit anywhere else." />
    {otherLinks.length ? (
      <LinkRows items={otherLinks} />
    ) : (
      <EmptyState title="Nothing here yet">Other links and assets will be added here over time.</EmptyState>
    )}
  </Page>
);

export const NotFoundPage = () => (
  <Page>
    <PageHeader title="This page doesn't exist" intro="The link may be out of date. The pages below are a good place to start." />
    <div className="flex flex-wrap gap-3">
      <Link to="/" className="btn-primary">
        About me
      </Link>
      <Link to="/publications/articles" className="btn-secondary">
        Articles
      </Link>
      <Link to="/publications/books" className="btn-secondary">
        Books
      </Link>
    </div>
  </Page>
);
