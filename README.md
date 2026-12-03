# 🍦 Iupi — Healthy Snacks E-Commerce

Custom multi-page e-commerce web application built for **Iupi (`@iupi_ricoysaludable`)**, an artisanal healthy snacks brand based in Buenos Aires, Argentina.

This project replaces an earlier WordPress/WooCommerce build with a fast, lightweight, zero-framework frontend architecture tailored to the brand's visual identity and direct WhatsApp ordering workflow.

🔗 **Live Demo:** [View Live Store](https://mariafernandamamone.github.io/iupi-snacks-web/)

[![Iupi Store Preview](./.github/assets/iupi-preview.webp)](https://mariafernandamamone.github.io/iupi-snacks-web/)
---

## ✨ Key Features

- **Multi-Page Application (MPA):** Seamless navigation across Home (`index.html`), Store (`tienda.html`), and Brand Story (`mi-historia.html`) powered by Vite.
- **Dynamic Catalog & Filtering:** Category filtering with URL query parameter support (`?categoria=`) for direct deep-linking from social media campaigns.
- **Simple & Variable Products:** Supports both fixed-price items and multi-variant products (e.g., different flavors, packs, or weights) with real-time price and stock updates.
- **Interactive Product Quick-View Modal:** Built with the native HTML `<dialog>` element for accessible product details, ingredients, and presentation info.
- **Persistent Shopping Cart Drawer:** Slide-over cart powered by `localStorage` featuring item quantity controls, variant distinction, item removal, and automatic subtotal calculation.
- **Direct WhatsApp Checkout:** Generates a pre-formatted order summary message and opens the WhatsApp API (`wa.me`) directly with the store's contact number injected securely at build time.
- **Automated CI/CD Deployment:** Configured with GitHub Actions to build and deploy to GitHub Pages on every push to `main`.

---

## 🛠️ Tech Stack & Architecture

- **Core:** Semantic HTML5, Vanilla JavaScript (ES6+ Modules, OOP `Product` & `Cart` classes)
- **Styling:** Sass (SCSS) structured following the **7-1 Pattern** (`abstracts`, `base`, `components`, `layout`, `pages`) using modern `@use` and `@forward` rules
- **Build Tool:** Vite (`appType: 'mpa'`)
- **State Persistence:** Web Storage API (`localStorage`)
- **CI/CD & Hosting:** GitHub Actions + GitHub Pages

---

## 📁 Project Structure

```text
iupi-snacks-web/
├── .github/
│   ├── assets/
│   │   └── iupi-preview.webp   # Repository preview screenshot
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD workflow
├── public/                     # Static assets (images, favicons)
├── src/
│   ├── js/
│   │   ├── classes/            # Product and Cart OOP models
│   │   ├── data/               # Product catalog data
│   │   └── main.js             # Entry point & DOM event handlers
│   └── scss/
│       ├── abstracts/          # Variables, mixins, brand palette
│       ├── base/               # Reset, typography
│       ├── components/         # Buttons, product cards, modal, cart drawer
│       ├── layout/             # Header, navigation, footer, grids
│       └── main.scss           # Main stylesheet entry point
├── index.html                  # Landing page
├── tienda.html                 # Product catalog & filtering page
├── mi-historia.html            # Brand story page
├── vite.config.js              # Multi-page Vite configuration
└── package.json
```

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/mariafernandamamone/iupi-snacks-web.git](https://github.com/mariafernandamamone/iupi-snacks-web.git)
   cd iupi-snacks-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add the WhatsApp recipient number (country code + area code + number, digits only):
   ```env
   VITE_WHATSAPP_PHONE=54911XXXXXXXX
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## 👩‍💻 Author

**María Fernanda Mamone**  
Frontend & Web Developer  
- Portfolio: [Fernanda Mamone Portfolio](https://mariafernandamamone.github.io/Fernanda-Mamone-Portfolio/)
- GitHub: [@mariafernandamamone](https://github.com/mariafernandamamone)