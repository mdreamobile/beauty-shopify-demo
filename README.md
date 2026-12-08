# Lumière Botanicals — Shopify Beauty & Skincare Storefront Demo

A modern, luxury **Beauty & Skincare E-Commerce Storefront** inspired by clean clinical Shopify themes (such as Dawn / Prestige / Impact). Built with semantic HTML5, modern CSS3, and vanilla JavaScript — ready for **GitHub Pages** deployment or conversion into a Shopify Liquid theme.

## ✨ Key Features

- **Luxury Skincare Brand Aesthetic**: Warm botanical color palette, editorial serif typography (*Cormorant Garamond* + *Plus Jakarta Sans*), and responsive grid layouts.
- **Interactive Product Catalog**:
  - Live category filtering (*All Products, Cleansers, Serums & Treatments, Moisturizers, Ritual Sets*).
  - Real-time search bar filtering by product name, benefits, or key botanical ingredients.
  - **Quick View Modal** displaying product size, clinical description, and key botanicals.
- **Slide-Out Shopify Cart Drawer**:
  - Persistent cart state powered by `localStorage`.
  - Dynamic **Free Express Shipping Progress Bar** ($65 threshold).
  - Quantity increment/decrement controls and item removal.
  - Simulated Shopify Checkout confirmation modal.
- **3-Step Daily Ritual Builder**: Interactive routine cards with one-click "Add Step" to bag.

## 📁 Folder Structure

```text
lumiere-botanicals-shopify-demo/
├── index.html          # Main storefront structure, modals & cart drawer
├── css/
│   └── style.css       # Responsive luxury skincare theme styles
├── js/
│   └── app.js          # Product catalog data, filtering, search & cart state
└── README.md           # Setup & GitHub Pages deployment guide
```

## 🚀 How to Deploy to GitHub & GitHub Pages

1. Create a new repository on [GitHub](https://github.com/new) (e.g., `lumiere-skincare-store`).
2. Extract this ZIP folder and upload all files (`index.html`, `css/`, `js/`, `README.md`) to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Lumiere Botanicals Shopify Demo Store"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/lumiere-skincare-store.git
   git push -u origin main
   ```
3. Go to **Repository Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Your live demo storefront will be published at `https://YOUR_USERNAME.github.io/lumiere-skincare-store/`.
