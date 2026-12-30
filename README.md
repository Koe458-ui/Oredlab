<p align="center">
  <img src="./assets/svg/logo.svg" width="120" alt="Oredlab Logo">
</p>

<h1 align="center">Oredlab</h1>
<p align="center">Website for <b>Ored AI</b> • <a href="https://oredlab.com">oredlab.com</a></p>

<p align="center">
  <img src="https://img.shields.io/badge/license-All%20rights%20reserved-475569.svg" alt="License: All rights reserved" />
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&amp;logoColor=white" alt="HTML5" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&amp;logoColor=white" alt="CSS3" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript&amp;logoColor=black" alt="JavaScript" /></a>
  <img src="https://img.shields.io/badge/Cloudflare-F38020?style=flat&amp;logo=cloudflare&amp;logoColor=white" alt="Cloudflare" />
  <a href="https://github.com/Koe458-ui/Oredlab"><img src="https://img.shields.io/github/last-commit/Koe458-ui/Oredlab?style=flat" alt="GitHub Last Commit" /></a>
</p>

<p align="center">
  <b>Looking for the AI model code, setup guides, or model roadmap?</b><br />
  All AI code has moved to <a href="https://github.com/Koe458-ui/OredAI"><b>Koe458-ui/OredAI</b></a>.
</p>

<div align="center">

<h2>🌐 Site &amp; Repositories</h2>

<table>
  <tr>
    <td><b>Live site</b></td>
    <td><a href="https://oredlab.com">oredlab.com</a></td>
  </tr>
  <tr>
    <td><b>Hosting</b></td>
    <td>Cloudflare Workers</td>
  </tr>
  <tr>
    <td><b>Website repo</b></td>
    <td><a href="https://github.com/Koe458-ui/Oredlab">Koe458-ui/Oredlab</a> (this repo)</td>
  </tr>
  <tr>
    <td><b>AI code repo</b></td>
    <td><a href="https://github.com/Koe458-ui/OredAI">Koe458-ui/OredAI</a> (MIT License)</td>
  </tr>
</table>

</div>

<h2 align="center">✨ What's in This Repo</h2>

<div align="center">

<table>
  <tr>
    <th align="center">Part</th>
    <th align="center">Details</th>
  </tr>
  <tr>
    <td align="center"><b>Main site</b></td>
    <td align="center"><code>index.html</code>, stylesheets in <code>css/</code>, and scripts in <code>js/</code></td>
  </tr>
  <tr>
    <td align="center"><b>Model pages</b></td>
    <td align="center">12 showcase pages in <code>html/</code> with matching SVGs, stills, MP4s, and icons</td>
  </tr>
  <tr>
    <td align="center"><b>Assets</b></td>
    <td align="center">Logo, custom font (<code>lora.woff2</code>), videos, and images under <code>assets/</code></td>
  </tr>
  <tr>
    <td align="center"><b>Tooling</b></td>
    <td align="center"><code>tools/svg_to_video.py</code> plus ESLint, Stylelint, HTML Validate, and Prettier</td>
  </tr>
</table>

</div>

<p align="center">
  <sub>Want to help? See <a href="CONTRIBUTING.md">CONTRIBUTING.md</a> • <a href="SECURITY.md">SECURITY.md</a> • <a href="CODE_OF_CONDUCT.md">CODE_OF_CONDUCT.md</a></sub>
</p>

<h2 align="center">🧪 Local Checks</h2>

Run the same checks CI runs:

```bash
npm ci
npm run lint:js
npm run lint:css
npm run lint:html
npm run format:check
```

<h2 align="center">📁 Repository Structure</h2>

```text
Oredlab/
├── .githooks/
│   └── pre-commit
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── scripts/
│   │   └── check_secrets.py
│   ├── workflows/
│   │   ├── autofix.yml
│   │   ├── ci.yml
│   │   ├── codeql.yml
│   │   ├── issue-manager.yml
│   │   ├── pr-description.yml
│   │   ├── pr_detail.yml
│   │   └── secret-scan.yml
│   └── dependabot.yml
├── assets/
│   ├── fonts/
│   │   └── lora.woff2
│   ├── MP4/
│   │   ├── blazer.mp4
│   │   ├── eclipse.mp4
│   │   ├── horizon.mp4
│   │   ├── magnetar.mp4
│   │   ├── nebula.mp4
│   │   ├── orion.mp4
│   │   ├── protostar.mp4
│   │   ├── pulsar.mp4
│   │   ├── quasar.mp4
│   │   ├── sirius.mp4
│   │   ├── supernova.mp4
│   │   └── void.mp4
│   ├── stills/
│   │   ├── blazer.webp
│   │   ├── eclipse.webp
│   │   ├── horizon.webp
│   │   ├── magnetar.webp
│   │   ├── nebula.webp
│   │   ├── orion.webp
│   │   ├── protostar.webp
│   │   ├── pulsar.webp
│   │   ├── quasar.webp
│   │   ├── sirius.webp
│   │   ├── supernova.webp
│   │   └── void.webp
│   └── svg/
│       ├── blazer.svg
│       ├── eclipse.svg
│       ├── horizon.svg
│       ├── logo.svg
│       ├── magnetar.svg
│       ├── nebula.svg
│       ├── orion.svg
│       ├── protostar.svg
│       ├── pulsar.svg
│       ├── quasar.svg
│       ├── sirius.svg
│       ├── supernova.svg
│       └── void.svg
├── css/
│   ├── about.css
│   ├── dialogs.css
│   ├── faq.css
│   ├── footer.css
│   ├── guide.css
│   ├── home.css
│   ├── menu.css
│   ├── model-page.css
│   ├── models.css
│   ├── planet.css
│   ├── shared.css
│   ├── typography.css
│   └── updates.css
├── html/
│   ├── blazer.html
│   ├── eclipse.html
│   ├── horizon.html
│   ├── magnetar.html
│   ├── nebula.html
│   ├── orion.html
│   ├── protostar.html
│   ├── pulsar.html
│   ├── quasar.html
│   ├── sirius.html
│   ├── supernova.html
│   └── void.html
├── js/
│   ├── main.js
│   ├── model-page.js
│   ├── models.js
│   └── planet.js
├── models/
│   └── icons/
│       ├── blazer.svg
│       ├── eclipse.svg
│       ├── horizon.svg
│       ├── magnetar.svg
│       ├── nebula.svg
│       ├── orion.svg
│       ├── protostar.svg
│       ├── pulsar.svg
│       ├── quasar.svg
│       ├── sirius.svg
│       ├── supernova.svg
│       └── void.svg
├── tools/
│   └── svg_to_video.py
├── .assetsignore
├── .gitignore
├── .htmlvalidate.json
├── .htmlvalidateignore
├── .prettierignore
├── .stylelintrc.json
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── SECURITY.md
└── wrangler.jsonc
```

<h2 align="center">License</h2>
<p align="center">
  Copyright © 2026 oredlab. All rights reserved.<br />
  This repository is public for viewing only. No permission is granted to copy, modify, redistribute, or reuse the site code, design, text, logo, or branding without written permission.<br />
  The AI model code lives in <a href="https://github.com/Koe458-ui/OredAI">OredAI</a> under the MIT License.
</p>

<h2 align="center">Team</h2>
<p align="center">
  The oredlab Team — <a href="https://oredlab.com">oredlab.com</a><br /><br />
  Albaze (Harsh)<br />
  Koe (Anish)
</p>

<div align="center">

<h2>🙏 Acknowledgments</h2>

<table>
  <tr>
    <th>Resource</th>
    <th>Contribution</th>
  </tr>
  <tr>
    <td align="center"><b>webflow</b> (innovation)</td>
    <td>Website design ideas</td>
  </tr>
  <tr>
    <td align="center"><b>Figma</b></td>
    <td>website structure design</td>
  </tr>
  <tr>
    <td align="center"><b>Figma docs</b></td>
    <td>Fonts choose</td>
  </tr>
</table>

</div>
