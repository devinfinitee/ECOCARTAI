# EcoCartAI - Frontend E-commerce Application

A modern, responsive e-commerce frontend application built with React, TypeScript, and Vite, integrated with the FakeStore API for product data.

## Features

- 🛍️ **Product Catalog**: Browse products from FakeStore API
- 🛒 **Shopping Cart**: Add/remove items with persistent local storage
- 🔍 **Search & Filter**: Search products and filter by categories
- 📱 **Responsive Design**: Mobile-first responsive layout
- ✨ **Smooth Animations**: GSAP-powered animations and transitions
- 🎨 **Modern UI**: Built with Tailwind CSS and Radix UI components

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5000`
   - The app should be running with hot reload enabled

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run preview` - Preview production build locally
- `npm run check` - Run TypeScript type checking

## Project Structure

```
EcoCartAI/
├── client/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components (Home, Shop)
│   │   ├── services/       # API services (FakeStore API)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── contexts/       # React contexts (Cart, etc.)
│   │   ├── utils/          # Utility functions and animations
│   │   └── types/          # TypeScript type definitions
│   ├── index.html          # HTML template
│   └── public/             # Static assets
├── attached_assets/        # Project assets
├── vite.config.ts         # Vite configuration
└── package.json           # Dependencies and scripts
```

## API Integration

This application uses the **FakeStore API** (https://fakestoreapi.com/) for product data:

- **Products**: Fetches real product data including images, prices, and descriptions
- **Categories**: Dynamic category filtering
- **No Authentication Required**: The API is free and doesn't require API keys
- **CORS Enabled**: Works directly from the browser

### Available Endpoints Used:
- `GET /products` - All products
- `GET /products/categories` - All categories
- `GET /products/category/{category}` - Products by category
- `GET /products/{id}` - Single product

## Troubleshooting

### Common Issues

1. **Port already in use**
   - The default port is 5000. If it's in use, Vite will automatically try the next available port
   - You can specify a different port in `vite.config.ts`

2. **API request errors**
   - Check your internet connection (FakeStore API requires internet access)
   - Verify the API is accessible: https://fakestoreapi.com/products

3. **Module not found errors**
   - Run `npm install` to ensure all dependencies are installed
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`

4. **TypeScript errors**
   - Run `npm run check` to see detailed TypeScript errors
   - Ensure all dependencies are properly installed

## Development Notes

- **Frontend Only**: This is a pure frontend application with no backend server
- **Vite**: Uses Vite for fast development builds and hot module replacement
- **React Query**: Handles API state management and caching
- **Local Storage**: Cart data persists in browser local storage
- **Responsive**: Mobile-first design with Tailwind CSS

## Production Deployment

When ready to deploy:

1. **Build the application**: 
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to any static hosting service:
   - Netlify
   - Vercel
   - GitHub Pages
   - Firebase Hosting
   - AWS S3 + CloudFront

3. **Preview locally** (optional):
   ```bash
   npm run preview
   ```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible UI components
- **React Query** - Server state management
- **Wouter** - Lightweight routing
- **GSAP** - Animations
- **FakeStore API** - Product data
