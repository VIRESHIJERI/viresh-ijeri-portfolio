# Viresh Ijeri | Developer Portfolio

A responsive, editorial-style personal portfolio built with **HTML5, CSS3, and vanilla JavaScript**. The site presents my background, technical interests, selected projects, skills, and learning journey through a minimal, typography-led interface.

<p align="center">
  <a href="https://github.com/VIRESHIJERI">GitHub</a> ·
  <a href="https://www.linkedin.com/in/viresh-ijeri-760690383/">LinkedIn</a> ·
  <a href="https://devloperportpolio.netlify.app/">Live Portfolio</a>
</p>

> **Live demo:** [https://devloperportpolio.netlify.app/](https://devloperportpolio.netlify.app/)

---

## Preview

### Home
![Portfolio home page](portfolio/assets/screenshots/home.png)

### About
![Portfolio about section](portfolio/assets/screenshots/about.png)

### Selected projects
![Portfolio projects section](portfolio/assets/screenshots/projects.png)

### Skills
![Portfolio skills section](portfolio/assets/screenshots/skills.png)

### Learning journey
![Portfolio learning journey section](portfolio/assets/screenshots/journey.png)

---

## Features

- Full-screen hero section with an animated SVG composition.
- Editorial-style typography and responsive page layouts.
- Project showcase with links to project demos and repositories.
- About, skills, and learning journey sections.
- Scroll reveal effects, reading progress indicator, and active navigation.
- Responsive navigation with a mobile menu.
- Reduced-motion support and visible keyboard focus states.
- Contact form integration through Web3Forms (requires an access key).

## Tech stack

| Layer | Technology | Usage |
|---|---|---|
| Structure | Semantic HTML5 | Page structure and content |
| Styling | CSS3 | CSS Grid, Flexbox, custom properties, responsive styling and animations |
| Behaviour | Vanilla JavaScript (ES6+) | Navigation, interactions, scroll effects and form handling |
| Browser APIs | Intersection Observer | Scroll-triggered reveal behaviour |
| Typography | Google Fonts | Playfair Display and Manrope |
| Contact | Web3Forms | Contact form submission, when configured |
| Development | Visual Studio Code, Git | Local development and version control |
| Hosting | Netlify or GitHub Pages | Static-site deployment |

**Architecture:** Static frontend website. No frontend framework, package installation, or build step is required.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── screenshots/
│       ├── home.png
│       ├── about.png
│       ├── projects.png
│       ├── skills.png
│       └── journey.png
├── LICENSE
├── README.md
└── .gitignore
```

## Getting started

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- Python installed if you want to use the optional local HTTP server.

### Run locally

1. Clone your repository:

   ```bash
   git clone YOUR_PORTFOLIO_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd YOUR_PORTFOLIO_FOLDER
   ```

3. Start a local server:

   ```bash
   python -m http.server 8000
   ```

4. Visit [http://localhost:8000](http://localhost:8000) in your browser.

You can also open `index.html` with the VS Code **Live Server** extension.

## Configuration

The JavaScript configuration is located near the top of `js/main.js`. Update the existing `CONFIG` values:

| Setting | Purpose |
|---|---|
| `email` | Email address used by the email link |
| `leetcode` | LeetCode profile URL; the related button remains hidden when empty |
| `web3formsKey` | Web3Forms access key used by the contact form |

To enable resume downloads, place a file named `resume.pdf` beside `index.html`, as expected by the existing page link.

**Security note:** Use a Web3Forms access key intended for public frontend use. Never put private API keys, passwords, or server secrets in client-side JavaScript.

## Deployment

This project is a static website and can be hosted without a backend build process.

### Netlify

1. Sign in to [Netlify](https://www.netlify.com/).
2. Import the portfolio repository or deploy the project folder.
3. Set the publish directory to the folder containing `index.html`.
4. Deploy and copy the generated website URL.
5. The live portfolio is available at [https://devloperportpolio.netlify.app/](https://devloperportpolio.netlify.app/).

### GitHub Pages

1. Push the project to GitHub.
2. Open the repository's **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Save and wait for GitHub Pages to publish the site.
6. Add the published URL to the Live Portfolio link above.

## Roadmap

- [x] Build responsive portfolio sections.
- [x] Add screenshots to the repository documentation.
- [ ] Configure and verify the live deployment URL.
- [ ] Configure and test the Web3Forms contact form.
- [ ] Add a resume PDF when ready.

## Author

**Viresh Ijeri**  
Computer Science Engineering student  
Cambridge Institute of Technology, Bengaluru

- GitHub: [@VIRESHIJERI](https://github.com/VIRESHIJERI)
- LinkedIn: [Viresh Ijeri](https://www.linkedin.com/in/viresh-ijeri-760690383/)

## License

Released under the MIT License. See [`LICENSE`](LICENSE) for details.

