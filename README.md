# CatyOS Website

<p align="center">
  <img src="assets/Banner.png" alt="CatyOS desktop banner" width="100%">
</p>

<p align="center">
  <strong>The official website of the CatyOS Project</strong>
</p>

<p align="center">
  <a href="https://catyos.github.io/CatyOS-website/">Website</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/CatyOS">GitHub</a>
  &nbsp;·&nbsp;
  <a href="https://gitlab.com/catyos1/releases">Releases</a>
</p>

## Overview

This repository contains the source code for the official CatyOS
website.

CatyOS is an independently developed, Arch Linux-based operating
system featuring the KDE Plasma desktop, native applications and
a dedicated system integration and package management infrastructure.

The website serves as the primary public entry point to the
CatyOS ecosystem, providing access to operating system downloads,
documentation, project information, artwork and community resources.

## Website Features

- Project overview and distribution information.
- ISO downloads and release information.
- Documentation and installation guides.
- Desktop screenshots, wallpapers and artwork.
- Changelog and development updates.
- Community and contribution resources.
- Responsive desktop and mobile layouts.

## Technology Stack

The website is built using standard web technologies:

| Technology | Purpose |
| --- | --- |
| HTML5 | Content and semantic page structure |
| CSS3 | Styling, responsive layouts and visual presentation |
| Vanilla JavaScript | Navigation and interactive functionality |
| GitHub Pages | Static website hosting and deployment |

The project intentionally avoids unnecessary frameworks,
runtime dependencies and build tools to maintain a simple,
accessible and maintainable website.

## Repository Structure

```text
.
├── README.md
├── LICENSE
├── index.html
├── sitemap.xml
├── assets/
├── css/
│   └── style.css
├── js/
│   └── main.js
└── pages/
    ├── about.html
    ├── artworks.html
    ├── changelog.html
    ├── community.html
    ├── contribute.html
    ├── documentation.html
    └── download.html
```

| Directory | Responsibility |
| --- | --- |
| `assets/` | Images, branding, screenshots and downloadable artwork |
| `css/` | Website styling and responsive layouts |
| `js/` | Client-side functionality |
| `pages/` | Individual website pages |

## Local Development

The CatyOS website is a static website. No package manager,
dependency installation or compilation step is required.

### 1. Clone the repository

```bash
git clone https://github.com/CatyOS/CatyOS-website.git
cd CatyOS-website
```

### 2. Start a local development server

With Python 3 installed, run:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

Alternatively, open `index.html` directly or use a local
development server provided by your preferred editor.

Using a local HTTP server is recommended when testing navigation,
relative asset paths and browser-dependent functionality.

### 3. Test your changes

Before submitting a contribution, verify:

- Desktop and mobile layouts.
- Navigation and internal links.
- Images and other static assets.
- Browser console errors.
- Accessibility and readability.
- Compatibility with GitHub Pages deployment.

## Deployment

The official website is hosted through GitHub Pages.

Production website:

https://catyos.github.io/CatyOS-website/

The repository uses a static website architecture, allowing
deployment without a separate application server or
frontend compilation pipeline.

## Contributing

Contributions to the website are welcome, including bug fixes,
documentation improvements, accessibility enhancements and
user interface improvements.

1. Review existing issues.
2. Fork this repository and clone your fork.
3. Create a dedicated development branch.
4. Implement and test your changes locally.
5. Commit your changes using a descriptive commit message.
6. Push your branch and open a pull request.

Example commit:

```bash
git switch -c fix/mobile-navigation

# Implement and test your changes.

git add PATH_TO_CHANGED_FILE
git commit -m "fix(website): improve mobile navigation"
git push -u origin fix/mobile-navigation
```

Replace `PATH_TO_CHANGED_FILE` with the relevant modified files.

Keep contributions focused and preserve the existing website
architecture unless a broader change has been discussed with
the maintainers.

For general contribution and engineering guidelines, see the
[CatyOS Contribution Guide](https://github.com/CatyOS/catyos-iso/blob/main/CONTRIBUTING.md).

Report website-specific problems through the
[website issue tracker](https://github.com/CatyOS/CatyOS-website/issues).

## Related Projects

| Repository | Purpose |
| --- | --- |
| [catyos-iso](https://github.com/CatyOS/catyos-iso) | Operating system and ISO build infrastructure |
| [catyos-packages](https://github.com/CatyOS/catyos-packages) | Package development and publication |
| [catyos-artworks](https://github.com/CatyOS/catyos-artworks) | Official branding and artwork |
| [CatyOS Releases](https://gitlab.com/catyos1/releases) | Operating system release distribution |

Explore the complete project ecosystem through the
[CatyOS GitHub organization](https://github.com/CatyOS).

## Contributors

Thank you to everyone who contributes to the development,
maintenance and improvement of the CatyOS website.

View the [complete contributor list](https://github.com/CatyOS/CatyOS-website/graphs/contributors).

## License

The repository's [LICENSE](LICENSE) file does not currently
specify licensing terms. Contact the project maintainers
before reusing or redistributing repository content.

Third-party artwork and assets may be subject to their own
licensing and attribution requirements.

---

<p align="center">
  Part of the <a href="https://github.com/CatyOS">CatyOS Project</a>.
</p>
