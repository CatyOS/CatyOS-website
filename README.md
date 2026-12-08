# CatyOS Website

![CatyOS desktop banner](assets/Banner.png)

<table align="center">
  <tr>
    <td align="center">
      <strong>Explore CatyOS</strong><br><br>
      <a href="https://catyos.github.io/CatyOS-website/">🌐 Website</a>
      &nbsp; · &nbsp;
      <a href="https://github.com/CatyOS">💻 GitHub</a>
      &nbsp; · &nbsp;
      <a href="https://gitlab.com/catyos1">🦊 GitLab</a>
    </td>
  </tr>
</table>

The official website for CatyOS, a lightweight, custom Linux distribution based on Arch Linux and featuring the KDE Plasma desktop. It introduces the project and provides a place to find release downloads, documentation, and community resources.

## Website Features

- CatyOS overview, desktop artwork, and screenshots
- Download links and release information
- Documentation and installation guides
- Changelog and project updates
- Community and contribution information
- Responsive layout with mobile navigation

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Repository Structure

```text
.
├── LICENSE
├── README.md
├── index.html
├── sitemap.xml
├── assets/
│   ├── catyos-wallpapers.zip
│   ├── favicon/
│   │   ├── favicon-16x16.png
│   │   └── favicon-32x32.png
│   └── screenshots/
│       └── hero_img.jpeg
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

## Running Locally

This is a static website; no package installation or build step is required.

1. Clone the repository and enter its directory:

   ```sh
   git clone https://github.com/CatyOS/CatyOS-website.git
   cd CatyOS-website
   ```

2. Open `index.html` in a browser, or start a local server from the repository root:

   ```sh
   python3 -m http.server 8000
   ```

   Then visit <http://localhost:8000>. You can also use an editor extension such as VS Code Live Server.

## Contributing

Contributions are welcome. To propose a change:

1. Fork the repository on GitHub and clone your fork.
2. Create a branch for your change:

   ```sh
   git switch -c my-change
   ```

3. Make and test your changes locally.
4. Commit your work with a clear message:

   ```sh
   git add .
   git commit -m "Describe your change"
   ```

5. Push the branch to your fork and open a Pull Request against this repository. Describe the change and reference any related issue, for example `Closes #66`.

## License

The repository's [`LICENSE`](LICENSE) file is currently empty, so no license terms are specified. Please check that file for the applicable license before reusing or distributing this project's content.