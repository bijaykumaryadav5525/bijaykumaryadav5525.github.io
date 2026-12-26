# Bijay Kumar Yadav — Portfolio

A personal portfolio built with plain HTML, CSS, and JavaScript. It has no
framework, package manager, build step, or backend.

## Run locally

From the repository folder, start a local web server:

```powershell
python -m http.server 8000
```

Open <http://127.0.0.1:8000> in your browser.

## Project structure

- `index.html` — page structure and portfolio content
- `style.css` — responsive layout, colors, and components
- `script.js` — GitHub project fetching, social links, and menu behavior
- `github-repositories.json` — saved repository snapshot used if GitHub is unavailable
- `certificates.json` — certificate titles, issuers, dates, and credential links
- `assets/images/` — profile and education images
- `assets/case-studies/` — case-study pages
- `pdf/` — résumé files
- `CNAME` — custom domain for GitHub Pages

Public repositories are fetched from GitHub using the profile settings near the
top of `script.js`; the saved snapshot is shown if the API is unavailable or
rate-limited. Update `certificates.json` to add certificate dates and credential
verification links. A missing credential URL leaves its Verify action disabled
rather than pointing to an unrelated profile. GitHub Pages can publish the
repository from its root; no build command is needed.
