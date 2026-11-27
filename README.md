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
4. Create the `v0.2.0` GitHub release so the `Get TypeJet free` links resolve.
5. Set the repository homepage to `https://s0hanbd.github.io/typejet-chrome-voice-typing/`.

`gh` is not authenticated on this machine, so use the web UI or run `gh auth login` first.

## Decisions baked into the copy

- Primary CTA goes to the latest GitHub release. No store badge or “Add to Chrome” claim.
- No analytics, cookies, testimonials, ratings or invented metrics.
- Demo is scripted. No microphone permission, network request or audio element.
- Hero is a CSS editor-and-popup mock. The 1.8 MB AI hero image is not used.
- “Free and open source” assumes `LICENSE` is added to the repository root.
- OG image is a 1200x630 crop of the brand kit social preview. Replace it with a render of the final hero when convenient.
- Real popup and settings screenshots were not available. No screenshot image is shipped, and `screenshot` is omitted from the SoftwareApplication JSON-LD rather than pointing at a mock.

## Checks run

- Hallmark static lint: `0 FAIL, 0 WARN`, plus copy notes because the supplied copy is verbatim.
- Unslop check: 0 em dashes, 0 en dashes, 0 AI vocabulary hits. Five curly apostrophes remain on purpose because the supplied brief requires typographic quotes.
- Lighthouse (Accessibility, Best Practices, SEO): 1 / 1 / 1, no failures.
- Linted demo: idle → recording → transcribing → done with no console errors.
- Popup and settings windows in the hero, demo and setup sections are rebuilt from `Whisper-Prototype.html`, rebranded to TypeJet.
- SEO: default-allow `robots.txt` with sitemap, valid sitemap for `/` and `/privacy.html`, one H1, unique title and meta description, canonical, OG/Twitter tags, `Offer` price 0, no fabricated `aggregateRating`.
- UI pattern: `product-demo-features` from UI/UX Pro Max, matched to the supplied plan.

## Pre-launch blockers outside this folder

- Add `LICENSE` to the repository root.
- Publish a `v0.2.0` GitHub release with the ZIP(s).
- Capture real popup/settings screenshots if store screenshots are wanted later (1280x800).
- Enable Pages and verify the live URL, 404 and OG preview.
