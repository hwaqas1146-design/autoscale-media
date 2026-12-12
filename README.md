# AutoScale Media

**AI-Powered Marketing Automation for US Real Estate Businesses**

A premium dark luxury/gold responsive website for AutoScale Media, an AI marketing automation agency initially focused on serving US real estate businesses. Built with plain HTML, CSS, and JavaScript — suitable for GitHub Pages hosting.

---

## 📁 Project Structure

```
autoscale-media/
├── index.html    # Main HTML page
├── styles.css    # All styles (dark luxury/gold theme)
├── script.js     # Interactive behavior (nav, form, animations)
└── README.md     # This file
```

---

## 🚀 Features

- **Premium dark luxury/gold design** with responsive layout
- **Hero section** with CSS-created 3D orbital artwork (no images required)
- **Services section** showcasing AI marketing automation offerings for real estate
- **Process workflow** with four-step methodology
- **About/Audience section** targeting real estate professionals
- **Contact section** with a mailto-based form (see note below)
- **FAQ section** with accessible accordion (details/summary elements)
- **Responsive mobile navigation** with hamburger toggle
- **Accessible styling** with focus-visible outlines, ARIA attributes, and reduced-motion support
- **Scroll animations** via Intersection Observer (respects prefers-reduced-motion)

---

## ✉️ Contact Form — Important Note

The contact form **does not store submissions**. It works by opening the user's default email client with a pre-filled message via a `mailto:` link. No data is sent to or saved on any server.

### Replacing the Placeholder Email

The site uses `hello@YOUR-DOMAIN.com` as a placeholder email address. You must replace this with your actual email domain before going live.

**Files to update:**

1. **`index.html`** — Find and replace all instances of `hello@YOUR-DOMAIN.com`:
   - The contact section mailto link
   - The footer email link

2. **`script.js`** — Find and replace `hello@YOUR-DOMAIN.com`:
   - The mailto link constructed in the `initContactForm()` function

**Steps:**

```bash
# From the project root, replace the placeholder in all files:
# Linux/Mac:
sed -i 's/hello@YOUR-DOMAIN.com/you@yourdomain.com/g' index.html script.js

# Or manually open each file and do a find-and-replace for:
#   hello@YOUR-DOMAIN.com
# Replace with your actual email address, e.g.:
#   info@autoscalemedia.com
```

---

## 🛠️ Technical Details

- **No frameworks or build tools** — pure HTML, CSS, and vanilla JavaScript
- **Google Fonts** — Playfair Display (headings) and Inter (body text) loaded via CDN
- **GitHub Pages compatible** — push to the `main` branch and enable Pages in repository Settings
- **No backend required** — the site is entirely static

---

## 📖 Usage

1. Clone or download this repository
2. Replace `hello@YOUR-DOMAIN.com` with your actual email (see above)
3. Open `index.html` in a browser to preview locally
4. To deploy via GitHub Pages:
   - Go to **Settings** → **Pages**
   - Set source to **Deploy from a branch**
   - Select **main** branch and `/ (root)` folder
   - Click **Save**

---

## ⚠️ Content Disclaimer

This website template does **not** include fabricated client testimonials, performance statistics, credentials, or case studies. All copy is general and placeholder-level. Replace with your actual business content, verified credentials, and real client data before publishing.

---

## 📄 License

This project is open source and available for personal and commercial use.
