# Jake & Elwood Agency

A responsive, three-page site for a fictional creative agency, built with vanilla HTML, CSS, and JavaScript for the **Taking It to the Next Level** unit of Scrimba’s [Learn Responsive Web Design](https://scrimba.com/learn-responsive-web-design-c029) course.

This version follows the tutorial’s design and implementation patterns, including the mobile-first layout and shared CSS Grid. My changes are targeted fixes to the production build, keyboard navigation, and contact demo.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Home page on desktop](docs/shots/wide.png) | ![Home page on mobile](docs/shots/mobile.png) |

See the [home page layout diagram](docs/homepage-layout.md) for how the sections adapt to narrower screens.

## Run locally

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the three static pages in `dist/`. Run `npm run preview` to check that build locally.

## Project structure

- `index.html`, `about.html`, and `contact.html` are the three page entry points.
- `src/css/` contains the mobile-first styles and shared custom properties.
- `src/js/main.js` handles mobile navigation, the footer year, and the contact demo. The form validates the fields and opens a confirmation dialog without transmitting or storing the input.
- `vite.config.js` configures the multipage build and relative asset paths.
- `docs/` contains screenshots and the layout diagram. See [agents.md](agents.md) for project conventions.

## References

- Scrimba unit **Taking It to the Next Level** in [Learn Responsive Web Design](https://scrimba.com/learn-responsive-web-design-c029)
- Adobe XD design reference for [Jake & Elwood](https://xd.adobe.com/spec/f255d364-6d5e-4aaf-7703-6f8d0a398281-8464/grid/)
- [Montserrat via Google Fonts](https://fonts.googleapis.com/css?family=Montserrat:400,700&display=swap) and [Font Awesome 7.0.1 via cdnjs](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css)
