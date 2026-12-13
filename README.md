# My Professional Portfolio

A modern, responsive portfolio website built with React and Tailwind CSS. This website showcases professional experience, skills, publications, downloads, AI resources and news, and contact information.

## Technologies Used

- **React**: Frontend framework
- **Tailwind CSS**: Utility-first CSS framework for styling
- **React Router**: Page routing
- **Lucide React**: Icon library
- **PostCSS**: CSS processing

## Project Structure

```
portfolio/
├── public/
│   ├── assets/                # Resume PDF
│   ├── data/ai-news.json      # AI news feed (written by the news agent)
│   ├── images/                # Static images
│   └── index.html
├── src/
│   ├── components/
│   │   ├── layout/            # Top toolbar, footer, shared page parts, menu structure
│   │   └── CertificationIcons.jsx
│   ├── data/
│   │   ├── site.js            # Profile details, downloads, other links
│   │   └── aiResources.js     # AI > Resources link hierarchy
│   ├── pages/                 # One file per page
│   ├── App.jsx                # Routes
│   └── index.css              # Design tokens and global styles
├── package.json
└── tailwind.config.js
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm start
```
The site will be available at http://localhost:3000 with hot-reload enabled.

### Production Build

Create an optimized production build:
```bash
npm run build
```
This creates a `build` folder with static files ready for deployment.

### Testing Production Build Locally

To test the production build locally:
```bash
npm install -g serve  # Install serve globally (if not already installed)
serve -s build
```

## Deployment

The site can be deployed to any static hosting service:
- Azure Static Web Apps
- GitHub Pages
- Netlify
- Vercel

## Adding Content

| What | Where |
|---|---|
| Top menu items | `src/components/layout/navigation.js` (the footer follows it) |
| Profile, contact details | `src/data/site.js` |
| Downloads, Other links | `src/data/site.js` |
| AI > Resources | `src/data/aiResources.js` (nested categories, see the comment at the top) |
| AI > News | `public/data/ai-news.json` |
| Experience | `src/pages/ExperiencePage.jsx` |
| Skills | `src/pages/SkillsPage.jsx` |
| Articles, Books | `src/pages/ArticlesPage.jsx`, `src/pages/BooksPage.jsx` |
| Resume | replace `public/assets/Resume of Klaus Barkhausen.pdf` |

The "Other" page is hidden from the menu but still works at `/other`.

### Recipe book (automated)

`public/assets/My Recipe Book.pdf` is committed by the [my-recipe-book](https://github.com/kbarkhausen/my-recipe-book) repo's workflow (`DEPLOY_METHOD=site-repo`) whenever a recipe changes. That push runs this site's deploy, which:

1. redraws `public/images/my-recipe-book-cover.webp` from the PDF's first page (`scripts/make-book-cover.py`), and
2. fingerprints the PDF (`scripts/book-meta.js`, also run before `npm start`), so the Books page links to `/assets/My%20Recipe%20Book.pdf?v=<hash>` and Cloudflare/browser caches never serve an old copy.

If the PDF is missing, the book shows as "Coming soon". The bot commits to `master`, so pull before pushing local changes.

### AI news feed format

The News page loads `/data/ai-news.json` each time it is opened, so the news agent only needs to rewrite that file. Items without a title or an http(s) URL are skipped.

```json
{
  "updated": "2026-12-13T09:00:00Z",
  "items": [
    {
      "title": "Headline",
      "url": "https://example.com/story",
      "source": "Publication name",
      "date": "2026-12-13",
      "summary": "One or two sentences.",
      "tags": ["Models"]
    }
  ]
}
```

## Customization

- Colors and fonts are defined in `src/index.css` (CSS variables) and mirrored in `tailwind.config.js`; keep the two in step.
- Fonts (Bricolage Grotesque and Newsreader) load from Google Fonts in `public/index.html`.

## Maintenance

After making changes:
1. Test locally with `npm start`
2. Build for production with `npm run build`
3. Test production build with `serve -s build`
4. Deploy updated build folder to hosting service