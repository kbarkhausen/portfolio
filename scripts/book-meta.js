// Runs before `npm start` and `npm run build`.
//
// The recipe book PDF is rebuilt and committed by the my-recipe-book repo, always at the same
// address. Cloudflare and browsers cache it for hours, so the Books page links to it with a
// version derived from the file's contents: a new PDF gets a new link and is fetched fresh.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const books = {
  recipeBook: 'public/assets/My Recipe Book.pdf',
};

const fingerprint = (relativePath) => {
  const file = path.join(root, relativePath);
  if (!fs.existsSync(file)) {
    console.warn(`book-meta: ${relativePath} not found; the book will show as coming soon.`);
    return { exists: false, version: null };
  }
  const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 12);
  return { exists: true, version: hash };
};

const meta = Object.fromEntries(Object.entries(books).map(([key, file]) => [key, fingerprint(file)]));

const outDir = path.join(root, 'src', 'data', 'generated');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'bookMeta.json'), `${JSON.stringify(meta, null, 2)}\n`);
console.log('book-meta:', JSON.stringify(meta));
