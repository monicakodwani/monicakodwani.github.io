# monicakodwani.com

Plain HTML and CSS, served by GitHub Pages. Pushing to `master` publishes it.

- Words and layout: `content/pages.mjs`
- Publications: `content/publications.json`
- Styles: `assets/css/site.css`
- CV: `docs/resume.pdf`

After editing anything in `content/` or the styles, rebuild the pages and commit the result:

```bash
node tools/build.mjs
```

To look at it locally, run `python3 -m http.server 8000` and open http://localhost:8000.

See [EDITING-GUIDE.md](EDITING-GUIDE.md) for common edits.
