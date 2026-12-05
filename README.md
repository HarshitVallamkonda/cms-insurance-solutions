# CM'S Insurance Solutions

A responsive static website for CM'S Insurance Solutions. The site uses plain HTML, CSS and JavaScript, so it has no build step, paid-service dependency or server-side form integration.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Import this folder into Vercel as a static site. No build command or output directory is required; the site entry point is `index.html`. A custom domain can be connected in the Vercel project settings.

## Replace placeholders and edit content

- **Logo:** replace `assets/cms-insurance-logo.png` with the approved emblem. The original supplied file is also kept at `assets/cms-insurance-emblem.png`.
- **V. Chandra Mohan photo:** replace `assets/chandra-mohan-portrait.jpeg` with the approved portrait crop and keep the image alt text in `index.html` accurate. The original supplied photo is also kept at `assets/chandra-mohan.jpeg`.
- **About photo:** replace `assets/about/chandra-mohan-about.png` with an approved crop; the original supplied event photo is in `assets/about/chandra-mohan-event.jpeg`.
- **Gallery:** edit the `galleryItems` array in `app.js`; keep each certificate or image path, alt text and caption accurate. Certificate images are stored in `assets/certificates/`.
- **Health information section:** edit the "Why health insurance matters" copy in `index.html`; its supplied images are in `assets/health/`.
- **Health insurance FAQs:** edit the five accessible disclosure items in `index.html`; keep answers aligned with current official policy documents.
- **Partner names and descriptions:** edit `partners.js`. The supplied names are explicitly marked as owner-provided, with active affiliations and approved wording pending confirmation. Supplied logo files are in `assets/partners/`.
- **Services and detail copy:** edit the `services` array in `app.js`. The service details render as expandable rows and start collapsed. Keep provider-specific information tied to verified, approved source material.
- **Contact details:** update the contact card, phone number, WhatsApp link, Instagram profile, office address and Google Maps link in `index.html` if these details change.

The inquiry form opens WhatsApp with a prefilled message to `9849235895`; visitors must review and send it themselves. The website does not submit or store form data. The website contains general educational information, not product-specific advice or promises.
