# Afridon IT Solutions — Website

The official website for **Afridon IT Solutions**, an IT consulting firm covering software development, data protection and ODPC compliance, cybersecurity, cloud, managed IT, data & AI, and e-learning.

It is a static site with no build step: plain HTML, CSS and JavaScript.

## Structure

```
index.html              Home page (sections, styles, scripts)
privacy.html            Privacy policy (Kenya Data Protection Act, 2019)
terms.html              Terms of use
404.html                Page-not-found page
robots.txt, sitemap.xml Search engine files
.well-known/security.txt Security contact
assets/                 Logo, favicons, social preview image, self-hosted fonts
```

## Sections

Navigation · Hero with animated orbit · Technology marquee · Key facts · Services (bento grid) · Data protection & Kenya DPA compliance · Industries (interactive) · Process · Selected work · Engagement models · FAQ · Contact form · Footer with privacy notice

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root.
- **Netlify / Vercel / cPanel:** upload the folder as-is.
- Point `afridon.co.ke` at the host, and keep the `canonical` and `og:url` tags in `index.html` in step with the live address.

## Editing content

Most content lives in arrays near the bottom of `index.html` (`S` services, `D` industries, `P` process, `W` work, `M` engagement models, `Q` FAQ). Edit the text there, and the page renders it.

Contact: info@afridon.co.ke · +254 747 140 050 (phone and WhatsApp).

The site sets no cookies and loads nothing from third parties (fonts are self-hosted).

The contact form opens the visitor's email app with the enquiry addressed to `info@afridon.co.ke`, or WhatsApp with the message filled in. To receive submissions directly instead, connect a form service such as Formspree or Web3Forms.
