# Sage Next - Hackathon Project

A modern Next.js web application showcasing Sage's accounting and payroll products, built for the hackathon project series.

## 🚀 Overview

Sage Next is a prototype web application that demonstrates a modern approach to presenting Sage's core business solutions. The application features a clean, responsive design with interactive product showcases for Sage Accounting and Sage Payroll.

### Key Features

- **Modern React/Next.js Architecture**: Built with Next.js 16.1.5 and React 19.2.3
- **Responsive Design**: Mobile-first approach with modern CSS
- **Product Showcases**: Dedicated pages for Sage Business Cloud Accounting (SBCA) and Sage Business Cloud Payroll (SBCP)
- **Component-Based Architecture**: Reusable React components for consistent UI
- **Customer Social Proof**: Dynamic customer logos display
- **Interactive Navigation**: Smooth routing between product pages

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.5
- **UI Library**: React 19.2.3
- **Icons**: React Icons 5.5.0
- **Styling**: CSS Modules/Global CSS
- **Development**: Hot reload, ESLint integration

## 📁 Project Structure

```
sage_next/
├── app/
│   ├── components/          # Reusable React components
│   │   ├── AccordionPanel.jsx  # FAQ accordion component
│   │   ├── CustomerLogos.jsx    # Customer logos display
│   │   ├── Footer.jsx          # Site footer
│   │   ├── Header.jsx          # Site header
│   │   ├── HeroBanner.jsx      # Hero banner component
│   │   ├── ProductCard.jsx     # Product card component
│   │   ├── ProductHeroBanner.jsx # Product-specific hero
│   │   └── StickyBanner.jsx    # Sticky banner component
│   ├── products/           # Product pages
│   │   ├── sbca/          # Sage Business Cloud Accounting
│   │   └── sbcp/          # Sage Business Cloud Payroll
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js           # Homepage
├── public/               # Static assets
└── package.json         # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, pnpm, or bun

### Installation & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

4. **Start editing:**
   - Modify `app/page.js` for homepage changes
   - Edit components in `app/components/` for UI updates
   - Update `app/globals.css` for styling changes

### Available Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
```

## 🎨 Components

### Core Components

- **`HeroBanner`**: Main homepage hero section with product cards
- **`ProductCard`**: Reusable product card component for showcasing products
- **`AccordionPanel`**: Interactive FAQ accordion component
- **`CustomerLogos`**: Displays customer logos for social proof
- **`ProductHeroBanner`**: Product-specific hero sections
- **`Header`** & **`Footer`**: Site navigation and footer content
- **`StickyBanner`**: Promotional banner component

### Product Pages

- **SBCA (`/products/sbca`)**: Sage Business Cloud Accounting showcase
- **SBCP (`/products/sbcp`)**: Sage Business Cloud Payroll showcase

## 🔧 Development Notes

- Built with App Router (Next.js 13+ app directory structure)
- Uses React Server Components where applicable
- Responsive design with mobile-first approach
- Component-based architecture for maintainability
- External Sage CDN assets for product imagery

## 🎯 Hackathon Goals

This project was developed as part of the Optimizely hackathon series to:
- Explore modern web development approaches for Sage products
- Test responsive design patterns
- Prototype component-based architecture
- Experiment with Next.js App Router features

## 📝 Future Enhancements

- Integration with Optimizely for A/B testing
- Enhanced product comparison features
- Interactive product demos
- Customer testimonials integration
- Performance optimizations

---

**Part of the Optimizely Hackathon Series - Sage Next Generation Web Experience**
