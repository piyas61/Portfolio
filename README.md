# MD Sala Uddin Portfolio

This portfolio is built with plain HTML, CSS and JavaScript.

## Files

- `index.html` - home page structure, personal information and page metadata
- `project.html` - reusable case study page and screenshot dialog
- `projects-data.js` - project titles, card summaries, case studies, screenshots and optional repository links
- `home.js` - builds project cards, counts and Java/C++ filters from the project data
- `project.js` - fills the case study, format selector, gallery and previous/next links from the project data
- `script.js` - theme switch, mobile menu, scroll effects and other page interactions
- `network.js` - animated network background on both pages
- `style.css` - layout, responsive styles, themes and animations
- `favicon.svg` - browser tab icon
- `vercel.json` - Vercel configuration for the static site

## Run locally

You can double-click `index.html` to open the site in a browser. For the best development experience, use VS Code with a Live Server extension, then open the local address it provides.

The site does not require React, TypeScript, Vite, npm or a backend server.

## Update a project page

Edit the matching project entry in `project.js`. Its `id` is the value after `?id=` in each project link in `index.html`. Add screenshots to the matching folder under `public/projects/`, then list their paths, alternative text and captions in that project's `gallery` array.
