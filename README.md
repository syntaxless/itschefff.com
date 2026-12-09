# itschefff.com

Static site, no build step.

- `index.html`: home
- `work-history/`: résumé page (download files are in `files/`)
- `case-studies/sol-republic/`: case study, commented out until phase two
- `assets/`: images, `site.css`, `site.js`

## Going live
The `go-live` branch has the `CNAME` file and no `noindex` lines. Merge it into `main` on the day DNS switches (the CNAME makes the github.io preview URL redirect to itschefff.com).
- DNS: apex A records to GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153), `www` CNAME to syntaxless.github.io. Leave MX/TXT records alone so email keeps working.
- Repo Settings, Pages: custom domain itschefff.com, then Enforce HTTPS once the certificate is ready

## Phase two: case studies
- Uncomment the page in `case-studies/sol-republic/index.html` and remove its redirect
- In `index.html`, search "Phase two": restore the View Project buttons and the Case Studies heading
- Only the Sol Republic button has a page; Ultimate Gaming and Effortless Office still need theirs

## Experience images
Commented out in `index.html`. Search "Experience image" to restore them.

## From The Feed
Each tile in `index.html` links to its Dribbble post. For a new post: add it first, drop the oldest, keep 12.
