# Editing guide

Don't edit the `.html` files by hand. `node tools/build.mjs` overwrites them.

- **Change wording:** edit the text in `content/pages.mjs`. Each page has its own function: `home`, `research`, `publications` and `cv`.
- **Add a publication:** copy an entry in `content/publications.json` and fill in `id`, `title`, `authors`, `venueFull`, `year` and `links`. The first link goes on the title. Set `shown` only if the venue should read differently from `venueFull`.
- **Change the selected publications on the home page:** edit `pick` and `short` in `home`.
- **Replace the CV:** overwrite `docs/resume.pdf`.
- **Update the date at the bottom:** change "Last updated" in `render`, at the end of `content/pages.mjs`.
- **Section links:** ids on the Research page, such as `how-people-audit`, are used by links elsewhere. Keep them.

Then run `node tools/build.mjs`, check the pages locally, and commit everything.
