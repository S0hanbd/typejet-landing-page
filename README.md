# TypeJet landing site

Static landing page for TypeJet Voice Typing. Everything in this folder is the intended content of `docs/` in <https://github.com/S0hanbd/typejet-chrome-voice-typing>. No build step, no framework, no runtime dependencies.

## Files

- `index.html` landing page
- `privacy.html` privacy policy and Chrome Web Store Limited Use disclosure
- `404.html` custom not-found page with inline styles
- `robots.txt`, `sitemap.xml`, `.nojekyll`
- `assets/css/styles.css`, `assets/js/main.js`
- `assets/fonts/inter-subset.woff2` (80 KB variable subset) and `INTER-LICENSE.txt`
- `assets/img/` symbol, favicon, touch icon and 1200x630 OG image from the supplied brand kit
- `LICENSE` MIT, to copy to the repository root before launch

All asset paths are relative, so the site works at the GitHub Pages subpath.

## Local preview

```powershell
python -m http.server 5500 --directory .
```

Open <http://localhost:5500/>.

## Deploy to GitHub Pages

1. Copy this folder's contents into `docs/` in the repository.
2. Copy `LICENSE` to the repository root and commit.
3. Repository settings → Pages → source **Deploy from a branch**, branch `main`, folder `/docs`.
4. Set the repository homepage to `https://s0hanbd.github.io/typejet-chrome-voice-typing/`.

`gh` is authenticated, so the private repo `S0hanbd/typejet-landing-page` can receive pushes directly.

## Decisions baked into the copy

- Primary CTA is **Set up TypeJet** and goes to the setup guide. The download release is a secondary action.
- Browser support is stated as Chrome 116+ or Edge everywhere.
- No numerical speed claim. The preview is explicitly simulated, and real speed is described as CPU and clip dependent.
- The setup section is a four-step overview. Commands, alternate launch methods, autostart and detailed troubleshooting live in the linked repository guide.
- The demo has one start control, inside the popup, and includes a visible copy-fallback explanation.
- Hero shows the insertion result, not just recording. The localhost badge was removed.
- Privacy copy distinguishes local processing, temporary file storage, session transcripts and service logs.
- No analytics, cookies, testimonials, ratings or store badges.
- Popup and settings windows are CSS rebuilds of `Whisper-Prototype.html`, rebranded to TypeJet.

## Checks run

- Hallmark static lint and Lighthouse (Accessibility, Best Practices, SEO) after the audit redesign.
- Unslop check: no em dashes, en dashes or AI vocabulary hits. Curly apostrophes are kept because the supplied brief requires typographic quotes.
- Demo: idle → preview recording → processing → inserted, with computed transcript metadata and no console errors.

## Pre-launch blockers outside this folder

- Add `LICENSE` to the repository root.
- Publish a `v0.2.0` GitHub release with the ZIP(s).
- Enable Pages and verify the live URL, 404 and OG preview.
