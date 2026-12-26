![Portfolio · Hyderabad   /   Day and night](docs/cover.svg)

<p align="center"><a href="#how-it-works">How it works</a>　 /　 <a href="#run-locally"><strong>Run locally</strong></a>　 /　 <a href="#try-it">Try it</a>　 /　 <a href="https://github.com/mrjashwanthreddy#selected-projects">All six projects ↗</a></p>

One portfolio, two ways to explore it. Both layouts share the same work history and project details, while the Hyderabad lake scene changes with the visitor’s local time.

## How it works

| Daylight | After dark |
| --- | --- |
| ![Hyderabad lake in daylight](assets/hyderabad-day.webp) | ![Hyderabad lake at night](assets/hyderabad-night.webp) |

[One HTML file](index.html) contains the two layouts, shared content and theme schedule. The [Node preview server](serve.mjs) maps the home page and both version paths to that file. The browser chooses the layout from the URL.

## Run locally

With Node.js installed, run the following from the repository root. No package installation or build step is required.

```sh
node serve.mjs
```

Open [the home page](http://127.0.0.1:4173/). If the port is occupied, set `PORT` before launching. For example, in PowerShell run `$env:PORT = "4180"` first.

## Try it

| View | Interaction |
| --- | --- |
| [Primary · /v1](http://127.0.0.1:4173/v1) | Open a project and select **JR** to return home. |
| [Classic · /v2](http://127.0.0.1:4173/v2) | Hover over or tap the portrait to reveal shortcuts. |
| Both versions | Press **Escape** to close a section. Refresh the URL to check routing. |

The day begins with sunrise at 5:30 am, transitions to daylight at 7 am, moves into sunset at 5 pm and reaches night at 7 pm.

<details>
<summary>Editing and static hosting</summary>

Edit the shared details in `index.html`. The [assets directory](assets) contains the portrait, scenery, résumé and bundled typefaces. Review the résumé’s public contact details before deploying a copy.

Publish the HTML and assets together over HTTPS for clipboard support. Configure direct requests to both version paths to return the same HTML. For NGINX, place this rule inside the site’s server block.

```nginx
location ~* ^/v[12]/?$ {
    try_files /index.html =404;
}
```

Fonts are bundled from Fontsource with their licenses. The social icons come from Simple Icons.

</details>

---

[Jashwanth Reddy Karumudi](https://github.com/mrjashwanthreddy) · [LinkedIn](https://www.linkedin.com/in/jashwanth-java-developer/)　 ·　 **[Next · BCT Cricket →](https://github.com/mrjashwanthreddy/bct)**
