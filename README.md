# Norlito G. Petite — Shopify Developer Portfolio

This is a dependency-free, responsive portfolio website based on the approved V2 dark editorial mockup. It includes the selected Shopify collaborations, CV achievements, expertise, experience, workflow, an eight-question FAQ accordion, and contact links.

## Files

```
index.html
styles.css
script.js
.nojekyll
assets/
  favicon.png
  norlito-petite-cv.pdf
README.md
```

- **index.html:** Page content, project cards, FAQ and SEO metadata.
- **styles.css:** Site design, responsive breakpoints, project art and accessibility styles.
- **script.js:** Mobile navigation, project filtering, FAQ behavior and active navigation.
- **assets/norlito-petite-cv.pdf:** The original supplied CV; linked to the download buttons.
- **assets/favicon.png:** NP monogram.
- **.nojekyll:** Allows GitHub Pages to serve the static files directly.

## Preview locally

Open `index.html` in a browser. No Node.js, npm installation or compilation is required.

For an HTTP preview, run this command while inside the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/ in your browser.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `portfolio`.
2. Extract the ZIP. Upload **the contents** of the extracted folder to the repository root, including the `assets` folder and `.nojekyll`. Do not upload the ZIP as the only file.
3. Commit the files to the `main` branch.
4. In the repository, select **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**. Choose `main` and `/ (root)`, then save.
6. After the deployment succeeds, open the published URL shown in Settings → Pages. A project repository generally has a URL of the form `https://YOUR-USERNAME.github.io/portfolio/`. If the repository is named `YOUR-USERNAME.github.io`, it generally uses the account's root Pages URL.

All internal paths are relative so this project can be served from an account site or a repository subdirectory. There is no need to change any path to match the repository name.

To upload from Terminal instead, replace the placeholder URL with your repository URL:

```bash
git init
git add .
git commit -m "Launch Shopify developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

If you created the repository with existing files, clone it first instead of initializing a new one.

## Before publishing

- Review the CV and the contact details. Publishing these files to an accessible GitHub Pages site also makes the included CV accessible to site visitors. Remove or redact any information you do not wish to share.
- The project card artwork is styled typography, not a screenshot of the client storefront. Replace it with approved, up-to-date desktop/mobile screenshots if desired. Project contributions are taken from the supplied CV and are not claims of sole ownership.
- The FAQ's remote collaboration, availability and support terms should be reviewed before publishing.
- The contact buttons open the visitor's email client. The portfolio does not collect or store form submissions and does not require a backend.
- Google fonts are loaded externally, with a local system-font fallback.

## Edit the project previews

1. Place an optimized WebP or JPEG screenshot in `assets/projects/` (create that folder if necessary).
2. Find the relevant project anchor in `index.html`, such as the one with class `project-art wholefood`.
3. Add the class `has-image` to that anchor and replace the inner decorative spans with an image:

```html
<a href="https://www.wholefoodessentials.co.uk/"
   target="_blank" rel="noopener noreferrer"
   class="project-art wholefood has-image"
   aria-label="Visit Wholefood Essentials (opens in a new tab)">
  <img src="assets/projects/wholefood.webp"
       alt="Wholefood Essentials storefront preview"
       loading="lazy" width="1200" height="675">
</a>
```

Use real screenshots that you have permission to display. Set each image's width and height attributes to its actual dimensions. The layout crops previews to a consistent aspect ratio.

## Update content and links

- Update the CV file in the `assets` directory, keeping the same name, or update all three CV links.
- Update project URLs, descriptions, categories, skill tags and FAQ answers in `index.html`.
- To change the color palette, edit the custom properties at the top of `styles.css`.
- Once the final Pages URL is known, you can add a canonical URL and absolute Open Graph image URL to the head of `index.html`.

No API keys or authentication credentials are required.
