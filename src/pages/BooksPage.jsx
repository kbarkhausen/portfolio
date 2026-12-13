import { BookOpen, ExternalLink, Download, ShoppingCart, ChefHat } from 'lucide-react';
import { Page, PageHeader, publicationTabs } from '../components/layout/PageParts';
import bookMeta from '../data/generated/bookMeta.json';

const recipeBookMeta = bookMeta.recipeBook || { exists: false, version: null };

/*
 * To add a book, append an entry to this list.
 *
 * availability: 'free'        -> "Free" tag
 *               'amazon'      -> "Available on Amazon" tag
 *               'coming-soon' -> "Coming soon" tag, buttons hidden
 *               omitted       -> no tag
 * cover:        path under /public, e.g. '/images/my-book.png'. Omit to show a placeholder.
 * links:        buttons shown with the book. type 'amazon' | 'download' | 'website'.
 *               The cover links to the first one, so put Amazon or the PDF first.
 */
// The recipe book PDF is rebuilt and committed by the my-recipe-book repo; its cover image is
// regenerated from the PDF on each deploy. `?v=` changes whenever the PDF does, so caches refresh.
const recipeBookVersion = recipeBookMeta.version ? `?v=${recipeBookMeta.version}` : '';

const books = [
  {
    title: 'My Recipe Book',
    subtitle: 'High-protein, healthy recipes for better nutrition and the best results',
    cover: recipeBookMeta.exists ? `/images/my-recipe-book-cover.webp${recipeBookVersion}` : undefined,
    placeholderIcon: ChefHat,
    availability: recipeBookMeta.exists ? 'free' : 'coming-soon',
    description: [
      'My personal collection of the best recipes I come across online and on social media. Every recipe goes through the same process: I make it myself, test it, and improve it for flavor, taste and nutrition. Only when it turns out to be a real hit does it earn a place in these pages.',
      'Each recipe then gets a second pass with the help of my AI agent. Together we rewrite it into a clear, easy-to-follow format and tune it to get the most health, nutrition and flavor out of every dish.',
      'These are meals that deliver real flavor and satisfaction and still give you optimal nutrition, without the overload of bad carbs, sugars, creams and greasy food. The book includes a shopping list and marks new and updated recipes, and it is rebuilt automatically whenever a recipe is added or improved.',
    ],
    links: [
      {
        type: 'download',
        label: 'Download the free PDF',
        href: `/assets/My%20Recipe%20Book.pdf${recipeBookVersion}`,
      },
    ],
  },
  {
    title: 'Total Fitness with Artificial Intelligence',
    subtitle: 'Practical Fitness and Cutting-Edge AI: The path to the best version of you!',
    cover: '/images/Book_product-med-res-462x600.png',
    availability: 'amazon',
    description: [
      'As a technologist who has spent countless hours in front of screens, I intimately understand the challenges of maintaining a healthy lifestyle in our modern, desk-bound world. This drove me to explore how we can leverage AI, particularly ChatGPT, to transform our sedentary routines into vibrant, healthy lifestyles.',
      "This book is born from my personal journey and passion for combining technology with wellness. I've witnessed firsthand how our increasingly digital lives can impact our health, and I've discovered innovative ways to use AI as a powerful ally in our fitness journey.",
      'My approach combines technical expertise with practical wellness strategies. I show you how to harness ChatGPT for personalized workout plans, nutrition guidance, and maintaining motivation. The book provides concrete strategies for breaking free from sedentary patterns while embracing the very technology that often keeps us desk-bound.',
      "What makes this guide unique is its focus on realistic, sustainable changes for busy professionals. I've included custom-crafted ChatGPT prompts throughout, ensuring you have AI-powered support for every aspect of your wellness journey - from mindset shifts to practical exercise routines.",
      "This isn't just another fitness book - it's a technology-enhanced roadmap to transforming your life, backed by my years of experience in both the tech and wellness spaces. Join me in discovering how AI can be the catalyst for living a healthier, more active life, regardless of your profession.",
    ],
    links: [
      {
        type: 'amazon',
        label: 'Buy the paperback',
        href: 'https://www.amazon.com/Total-Fitness-Artificial-Intelligence-Cutting-Edge/dp/B0CMQKBWFJ',
      },
      { type: 'amazon', label: 'Kindle edition', href: 'https://www.amazon.com/dp/B0CM1CV7VZ' },
      { type: 'website', label: 'Explore Total Fitness AI', href: 'https://www.totalfitness.ai' },
    ],
  },
];

const tags = {
  free: { label: 'Free', className: 'bg-ledger-soft text-ledger' },
  amazon: { label: 'Available on Amazon', className: 'bg-amber/10 text-[#8a5d0f]' },
  'coming-soon': { label: 'Coming soon', className: 'bg-rule/60 text-slate' },
};

const linkIcons = { amazon: ShoppingCart, download: Download, website: ExternalLink };

const coverActions = { amazon: 'View on Amazon', download: 'Open the PDF', website: 'Visit the website' };

// The cover and title link to the book's first button (Amazon or the PDF), when it has one.
const primaryLink = (book) => (book.availability !== 'coming-soon' && book.links[0]) || null;

const Cover = ({ book }) => {
  const target = primaryLink(book);
  const image = <CoverImage book={book} />;
  if (!target) return image;
  return (
    <a
      href={target.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${book.title}: ${coverActions[target.type] || target.label}`}
      title={coverActions[target.type] || target.label}
      className="group mx-auto block w-fit rounded-xl transition-transform duration-200 hover:-translate-y-1"
    >
      {image}
    </a>
  );
};

const CoverImage = ({ book }) => {
  const Placeholder = book.placeholderIcon || BookOpen;
  return book.cover ? (
    <img
      src={book.cover}
      alt={`Cover of ${book.title}`}
      loading="lazy"
      className="mx-auto w-full max-w-[18rem] drop-shadow-[0_30px_30px_rgba(15,30,51,0.25)]"
    />
  ) : (
    <div className="mx-auto flex aspect-[462/600] w-full max-w-[15rem] flex-col justify-between rounded-2xl bg-ink p-6 text-paper shadow-[0_30px_50px_-25px_rgba(15,30,51,0.55)]">
      <Placeholder className="h-10 w-10 text-ledger-soft" aria-hidden="true" />
      <p className="text-[1.35rem] font-semibold leading-tight tracking-tight">{book.title}</p>
    </div>
  );
};

const Book = ({ book }) => {
  const tag = tags[book.availability];
  const target = primaryLink(book);
  return (
    <li className="grid gap-10 border-t border-rule py-14 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <Cover book={book} />
      </div>
      <div className="lg:col-span-8">
        {tag && <p className={`inline-flex rounded-full px-3 py-1 text-sm ${tag.className}`}>{tag.label}</p>}
        <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
          {target ? (
            <a
              href={target.href}
              target="_blank"
              rel="noopener noreferrer"
              title={coverActions[target.type] || target.label}
              className="transition-colors hover:text-ledger"
            >
              {book.title}
            </a>
          ) : (
            book.title
          )}
        </h2>
        {book.subtitle && <p className="mt-3 text-[1.2rem] text-ledger">{book.subtitle}</p>}

        <div className="mt-7 space-y-5">
          {book.description.map((paragraph) => (
            <p key={paragraph} className="prose-body">
              {paragraph}
            </p>
          ))}
        </div>

        {book.availability !== 'coming-soon' && book.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {book.links.map((link, i) => {
              const Icon = linkIcons[link.type] || ExternalLink;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={i === 0 ? 'btn-primary' : 'btn-secondary'}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </li>
  );
};

const BooksPage = () => (
  <Page>
    <PageHeader
      tabs={publicationTabs}
      title="Books"
      intro="Practical guides on using AI to improve everyday life. Some are free to download; others are available on Amazon."
    />
    <ul className="border-b border-rule">
      {books.map((book) => (
        <Book key={book.title} book={book} />
      ))}
    </ul>
  </Page>
);

export default BooksPage;
