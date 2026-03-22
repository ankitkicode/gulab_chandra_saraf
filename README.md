# Gulab Chand Sarraf - Premium React Website

This repository contains the premium, high-converting React application developed for **Gulab Chand Sarraf** using Vite, React Router, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start
### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The site will be available at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
The optimized static site will be generated in the `dist/` directory.

---

## 🛠️ Tech Stack & Architecture
- **Framework**: React 18 / Vite
- **Styling**: Tailwind CSS (Custom thematic configuration for luxury Gold/Brown colors)
- **Animations**: Framer Motion (Optimized viewport scroll animations)
- **Icons**: FontAwesome 6
- **Routing**: React Router v6

### Theming
Configured in `tailwind.config.js`:
- `brand-gold`: `#D4AF37`
- `brand-brown`: `#3B2F2F`
- Typography: **Playfair Display** (Serif) & **Lato** (Sans)

---

## 🌍 Deployment Guide

This project is a 100% static React Single Page Application (SPA), meaning it can be deployed seamlessly to services like Vercel or Netlify.

### 🔺 Deploying to Vercel
1. Push this repository to GitHub/GitLab.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your Git repository.
4. Vercel will automatically detect `Vite`.
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**.

*Note on Client-Side Routing: Vercel automatically creates a `vercel.json` rewrite rule for Vite SPAs when using their default presets, ensuring `react-router-dom` works out of the box.*

### 💠 Deploying to Netlify
1. Log in to [Netlify](https://netlify.com/) and select **Add new site > Import an existing project**.
2. Connect your Git provider and select the repo.
3. Build Settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy Site**.
5. **IMPORTANT (For Routing):** Create a file named `_redirects` inside the `public/` directory with the following content to fix refresh issues:
   ```
   /*    /index.html   200
   ```

---

## 📝 Scaling / E-Commerce Ready
If the brand wishes to scale to full e-commerce later:
1. **Backend Integration**: Replace hardcoded `products` arrays inside `Collections.jsx` with API calls to MedusaJS, Shopify Storefront API, or a custom CMS (Sanity/Strapi).
2. **Cart Context**: Add a React Context or Redux store to manage cart state.
3. **Payment Gateway**: Integrate Razorpay or Stripe for seamless Indian payment processing using their React SDKs.
