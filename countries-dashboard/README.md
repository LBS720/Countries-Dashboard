<!-- @format -->

# Countries Dashboard

A simple dashboard for exploring countries by population, capital city, and more. Built with React 19, MobX, react-jss, and Material-UI.

## Features

- Search countries by name
- Sort by name or population
- Responsive and mobile-friendly design
- Animated dropdowns and beautiful UI
- Custom notifications and loaders
- Country cards with flag, name, capital, and population
- Theming and typography via JSS and MUI

## Tech Stack

- React 19
- MobX
- react-jss
- Material-UI (MUI)
- TypeScript
- Vite

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the app locally:**
   ```bash
   npm run dev
   ```
3. **Open in browser:**
   Navigate to [http://localhost:5173](http://localhost:5173)

## Project Structure

- `src/components/` — UI components (CountryCard, CountryList, SearchBox, SortDropdown, etc.)
- `src/pages/` — Main dashboard page
- `src/store/` — MobX stores
- `src/styles/` — Theme, typography, and global styles
- `src/assets/` — Images, icons, backgrounds
- `src/hooks/` — Custom hooks (notifications, etc.)
- `src/enums/`, `src/models/` — TypeScript enums and models

## Customization

- Change theme colors in `src/styles/theme.ts`
- Change font in `src/styles/typography.ts`
- Add or edit notifications in `src/hooks/useNotification.tsx`

## Docker

1. **Build Docker image:**
   ```bash
   docker build -t countries-dashboard .
   ```
2. **Run the container:**
   ```bash
   docker run -p 8080:80 countries-dashboard
   ```
3. **Open in browser:**
   Navigate to [http://localhost:8080](http://localhost:8080)

The app is served with Nginx and supports client-side routing.
