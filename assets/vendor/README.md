Third-party libraries bundled so the storefront never loads files from a CDN.

- fontawesome: @fortawesome/fontawesome-free 5.15.4 (css/all.min.css + woff2/woff webfonts). License: Font Awesome Free License (icons CC BY 4.0, fonts SIL OFL 1.1, code MIT) — see fontawesome/LICENSE.txt. Source: https://github.com/FortAwesome/Font-Awesome/tree/5.15.4
- quill: quill 2.0.3 (dist/quill.js, dist/quill.snow.css). License: BSD-3-Clause — see quill/LICENSE.txt. Source: https://github.com/slab/quill/tree/v2.0.3

Refresh: npm pack <pkg>@<version> and copy the same files (drop the sourceMappingURL comments).
