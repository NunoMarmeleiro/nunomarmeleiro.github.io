# nunomarmeleiro.github.io

Nuno Marmeleiro · Software Engineer · Portfolio

The source for my personal site — a single-page portfolio covering my background,
selected work, and where I'm available to work.

🔗 **Live:** [nunomarmeleiro.github.io](https://nunomarmeleiro.github.io)

---

## Stack

Plain HTML, CSS and JavaScript. No framework, no bundler, no dependencies,
no build step — the files in this repo are what the browser loads.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and all copy |
| `styles.css` | Styling, including the light/dark theme variables |
| `script.js` | Theme toggle, mobile menu, and both carousels |
| `i18n.js` | Translation tables and the language switcher |
| `artifacts/` | Profile photos and the CV |

---

## Running it locally

Because the site is static, any web server works. From the project root:

```bash
python3 -m http.server 8765
```

Then open <http://localhost:8765>.

Opening `index.html` directly with `file://` loads the page, but asset paths start
with `/` and so only resolve correctly on a server. Use one.

---

## Languages

The site is available in **English** and **German**, switched with the `EN / DE`
pills in the header.

On a first visit the language follows the visitor's browser setting, falling back
to English. Once someone picks a language it is remembered in `localStorage` and
takes precedence over the browser.

English is the source of truth and lives directly in the HTML, so the page reads
fine with JavaScript disabled — only the availability carousel needs it, since
those cards are built at runtime. German is applied on top of the English.

### Changing existing copy

Text marked for translation carries a `data-i18n` attribute naming its key:

```html
<h3 data-i18n="path.s5.title">Started my professional career</h3>
```

What actually renders comes from `i18n.js`, not from the HTML. To change a
string, edit its entry there — and keep the HTML in sync so the no-JS fallback
still matches.

### Adding a language

1. Copy the `en` block in `i18n.js` and translate the values.
2. Use its language code as the key, for example `de`.
3. Add a matching button to the switcher in `index.html`:

   ```html
   <button class="lang-btn" type="button" data-lang="fr" aria-pressed="false">FR</button>
   ```

Nothing else needs to change. Missing keys fall back to English rather than
rendering blank.

### What is deliberately not translated

Proper nouns (schools, employers, `CASA`), the thesis title, the technology list,
brand names, and the `EN`/`DE` labels themselves.

---

## Editing content

| To change | Edit |
| --- | --- |
| Contact, email, phone, socials | `CONTACT` at the bottom of `script.js` |
| Availability cards | `PLACES` in `script.js`; wording in `i18n.js` |
| Profile photo carousel | `PHOTO_COUNT` and `photos` in `script.js` |
| CV | `artifacts/resume/` and the three download links in `index.html` |
| Colours and theme | The `:root` variables at the top of `styles.css` |

The availability carousel is data-driven: each entry in `PLACES` holds translation
*keys*, not text, so new cities can be added without touching the rendering code.

---

## Deployment

Pushing to `main` publishes the site. The repository name matches the GitHub Pages
domain, so the site is served from the root — which is why asset paths in the code
start with `/`.
