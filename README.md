# MD Sala Uddin Portfolio

This portfolio is built with plain HTML, CSS and JavaScript.

## Files

- `index.html` - website structure and content
- `project.html` - reusable project page template
- `project.js` - project content, Esports format switcher, and screenshot viewer
- `style.css` - layout, colors, responsive design and light/dark themes
- `script.js` - theme switcher, mobile navigation, scroll effects, profile motion, and copy-email button
- `public/images/profile.jpg` - profile photo
- `public/projects/cpp-rental/` - C++ rental screenshots
- `public/projects/esports/` - Esports Arena screenshots
- `public/projects/java-rental/` - Java rental screenshots
- `public/projects/payroll/` - payroll screenshots
- `public/CV/MD SALA UDDIN_CV.pdf` - downloadable public CV
- `favicon.svg` - browser tab icon

## Run locally

You can double-click `index.html` to open the site in a browser. For the best development experience, use VS Code with a Live Server extension, then open the local address it provides.

The site does not require React, TypeScript, Vite, npm or a backend server.

## Update a project page

Edit the matching project entry in `project.js`. Its `id` is the value after `?id=` in each project link in `index.html`. Add screenshots to the matching folder under `public/projects/`, then list their paths, alternative text and captions in that project's `gallery` array.
