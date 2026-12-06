# Kafeel Faisal — Personal Portfolio

A static, responsive portfolio website built with HTML, CSS and Vanilla JavaScript. It is ready for Cloudflare Pages Direct Upload.

## Pages
- `index.html` — Home
- `about.html` — About
- `graphic-design.html` — Graphic Design portfolio
- `web-development.html` — Web Development portfolio
- `certificates.html` — Certificates gallery
- `contact.html` — Contact form and contact links
- `404.html` — Not found page

## Preview locally
Open `index.html` in a browser. For best results, run a local static server from this folder (for example, VS Code Live Server).

## Update your content
Most editable content is in `js/data.js`.

### Logo
Replace `assets/images/logo/kf-logo.png` with your updated logo, keeping the same filename.

### Graphic design projects
1. Put new image files in `assets/images/graphic-design/`.
2. Add a new object to `window.GRAPHIC` in `js/data.js`.
3. Set `title`, `cat`, `thumb`, `images`, `desc`, `tools`, and `ratio`.
4. Use one of these categories exactly:
   - `Branding & Identity`
   - `Social Media Design`
   - `Marketing Graphics`
   - `Other Graphic Design`

### Web development projects
1. Put screenshots/previews in `assets/images/web-development/`.
2. Add an object to `window.WEB` in `js/data.js`.
3. Add a real live URL in `live` only when the project is publicly available. Leave it empty otherwise.

### Certificates
1. Put certificate preview images in `assets/images/certificates/`.
2. Add an object to `window.CERTS` in `js/data.js`.
3. `file` is optional and can point to the original PDF in the certificates folder.

### Contact details
Edit the `window.SITE` object in `js/data.js`:
- `email`: your email address
- `whatsapp`: digits only, including country code (for Pakistan, start with `92`; do not include `+` or spaces)
- `instagram`, `linkedin`, `github`: full profile URLs
- `formEndpoint`: a Formspree endpoint, once configured

The contact form does not send messages until a real form endpoint is configured. The website displays an honest notice while it is unconnected.

## Deploy to Cloudflare Pages
1. Sign in to Cloudflare.
2. Open **Workers & Pages** and choose **Create** / **Create application**.
3. Select **Pages** and choose **Upload assets** / **Direct Upload**.
4. Give the project a name, then upload the contents of this folder (the folder containing `index.html`, not the ZIP itself, if the interface asks for files).
5. Deploy. Cloudflare will provide a `*.pages.dev` address.
6. Open that address and test all pages, navigation, images and contact links.

No build command is required. No framework or server-side runtime is required.

## Notes
- All portfolio images and certificate previews supplied with the project are included.
- Some certificates also include their original PDF files; open them from the certificate detail modal.
- Replace or edit any project description that you want to make more specific before publishing.
- Do not publish private phone numbers or email addresses unless you want them public.
