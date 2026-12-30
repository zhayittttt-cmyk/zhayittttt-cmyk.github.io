# Personal site

Plain HTML, one stylesheet, one small script, no build step. Hosted on GitHub Pages.

## Layout

```
index.html        home: intro, links, hobbies
notes.html        short notes, one table per subject (course notes are kept private)
trivia.html       small problems with drop-down answers, linked from the notes page
research.html     research
tutoring.html     tutoring info + problem sets
reading.html      self-study list
now.html          what you're doing this term
404.html          served for any missing URL (uses absolute paths for that reason)
style.css         all styling; colours and widths are variables at the top
links.js          changes the colour of a clicked link in the page content until the page is refreshed
cv/cv.pdf         your CV                                  (add the file)
notes/mit<number>/notes.pdf       MIT reading notes, linked from the reading page
notes/math456/notes.pdf           MATH 456 (Algebra 3) reading notes, linked from the reading page
notes/short/<topic>.pdf           short notes, one PDF per topic
problem-sets/<topic>.pdf          tutoring problem sets   (add the files)
fonts/            math-symbols.woff2: the symbols ⊗ ℙ ℤ ∫ ⇄ ℵ ∇ for the notes page (Noto Sans Math, OFL.txt)
katex/            KaTeX 0.19.1 (MIT licence), which draws the formulas on the trivia page
.nojekyll         tells GitHub Pages to serve the files as-is
```

## Publish

1. On GitHub, create a public repository named `zhayittttt-cmyk.github.io` (your actual username).
2. In this folder:

   ```sh
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin git@github.com:zhayittttt-cmyk/zhayittttt-cmyk.github.io.git
   git push -u origin main
   ```

3. On the repository page: Settings → Pages → Build and deployment → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`. Save.
4. The site is at `https://zhayittttt-cmyk.github.io` within a couple of minutes. Every later `git push` republishes it.

## Before publishing

- Add the PDFs listed under Layout; every PDF link on the notes and tutoring pages expects one.

## Conventions

- Folder and file names: lowercase, no spaces, no `&` (they become `%20` and `%26` in URLs).
- `publish.sh` sets the "Updated" cell of a row on the notes page to the current month whenever one of the row's PDFs changes. For a PDF added another way, change the cell by hand. Keep each table row of `notes.html` on one line: the script finds a row by its PDF link.
- Every page links the stylesheet, the script and the icons with a version number (the `?v=` at the end of the link). After changing `style.css`, `links.js` or an icon, raise its number on every page; otherwise browsers keep showing the copy they saved.
- Short-note topics have a grey symbol before them; the markup is in the editing notes above the short-notes table. A symbol that Source Serif 4 lacks (beyond ⊗ ℙ ℤ ∫ ⇄ ℵ ∇) falls back to whatever font the visitor has.
- Trivia problems: copy an `<li>` in `trivia.html`; the markup is in the editing notes above the list. Formulas are LaTeX between `$` signs. KaTeX is hosted here, not loaded from another server, so that ad blockers and strict networks don't stop it. To update it, replace the files in `katex/` and change the `?v=` on its three links.
- Course notes from McGill lectures are not posted here: they follow the professors' lectures closely, so a course's notes go up only with its professor's permission. The term, time-capsule and course-symbol styles in `style.css` serve the private copy of the notes page.
- Keep each PDF under ~25 MB. GitHub refuses files over 100 MB and wants the whole repository under 1 GB.
- Only post material you wrote yourself.

## Later

- Custom domain: buy one, add it under Settings → Pages → Custom domain, and point the domain's DNS at GitHub as the settings page describes. HTTPS is handled for you.
- If the shared header/footer becomes a pain to keep in sync across pages, that's the point to move to Hugo. The content carries over as-is.
