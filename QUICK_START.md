# Quick Start Guide

## Running the Application

### Step 1: Install Dependencies
```bash
npm install --legacy-peer-deps
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: **http://localhost:3000**

## Available Pages

- **Dashboard**: http://localhost:3000/dashboard
- **Sign Up**: http://localhost:3000/auth/signup
- **Sign In**: http://localhost:3000/auth/signin
- **Platforms**: http://localhost:3000/platforms
- **Expenses**: http://localhost:3000/expenses
- **Forecast**: http://localhost:3000/forecast
- **Tax**: http://localhost:3000/tax
- **Savings**: http://localhost:3000/savings
- **Settings**: http://localhost:3000/settings
- **Onboarding**: http://localhost:3000/onboarding

## Troubleshooting

### If Tailwind CSS 4 Issues Persist

If you encounter Tailwind CSS 4 compatibility issues, you can downgrade to Tailwind CSS 3:

```bash
npm install tailwindcss@^3.4.0 --save-dev --legacy-peer-deps
```

Then update `postcss.config.js`:
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

And update `app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Build for Production

```bash
npm run build
npm start
```

