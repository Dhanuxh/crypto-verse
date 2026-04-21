# Project Codebase Overview

This document provides a clear, file-by-file explanation of how the cryptocurrency tracking website works. The codebase is designed to be minimal, utilizing simple React concepts paired with a premium aesthetic.

## 1. Entry Point & Configuration

### `src/main.jsx`
**Purpose**: This is the absolute starting point of your React application. 
**Function**: It takes the core `App` component and renders it into the actual HTML DOM (specifically pointing to the `<div id="root"></div>` found in your `index.html`). It also imports the global CSS styles so they apply immediately across the entire app.

### `src/index.css`
**Purpose**: The central design system and styling hub.
**Function**: Instead of relying on scattered CSS files or external frameworks, `index.css` acts as the single source of truth for the app's visual identity. It defines CSS variables for colors, borders, and transitions. It also holds the custom animations (like the `.fade-in` load effect) and setups for the glowing "glassmorphism" aesthetic applied to grids, cards, and forms. 

---

## 2. Routing & Layout

### `src/App.jsx`
**Purpose**: The navigation and layout controller.
**Function**: 
- **Navbar Implementation**: Houses a simple top-level navigation bar using the `NavLink` component from `react-router-dom` to let the user move quickly between pages while highlighting the currently active page.
- **Routing Setup**: Wraps the application layout in a `<Router>` and sets up standard `<Routes>`. These routes map specific URL paths (like `/about` or `/faq`) to the corresponding components in the `src/pages/` directory.

---

## 3. Data Management

### `src/api/coingecko.js`
**Purpose**: Manages all communication with external APIs.
**Function**: Connects to the public CoinGecko API. While it holds several capabilities, the primary function currently used is `fetchCoins(page, perPage)`, which effortlessly securely reaches out to CoinGecko and grabs real-time market data. It also contains helpful utility functions like `formatPrice` which ensures massive or micro numbers are consistently styled with dollar signs and decimals before rendering.

---

## 4. The Pages

### `src/pages/Home.jsx`
**Purpose**: The main functional center of the app.
**Function**: 
1. **Data Fetching**: Upon loading, it uses a React `useEffect` hook to invoke the `fetchCoins` API method natively asking for exactly `10` coins on page `1`.
2. **Auto-Refresh mechanism**: It runs a reliable `setInterval` background timer that silently refreshes prices every 60 seconds without disrupting the user interface.
3. **Display**: Receives the raw JSON data, extracts the image, symbol, name, and current price, and renders them dynamically inside the polished grid layout configured in our CSS.

### `src/pages/About.jsx`
**Purpose**: Simple static informational component.
**Function**: Returns a straightforward HTML structure describing the project's purpose (delivering a simple, graph-free approach to checking leading cryptos) draped in the global aesthetic.

### `src/pages/Services.jsx`
**Purpose**: Highlights features in a structured format.
**Function**: Implements heavily styled CSS list items (`<ul>` and `<li>`) with native icon placements to explain the app's capabilities directly.

### `src/pages/FAQ.jsx`
**Purpose**: Provides answers to common queries.
**Function**: Uses a repeating container box design (`.faq-item`) to elegantly pair questions with answers to provide clarity to users about update frequencies, data sources, etc.

### `src/pages/Contact.jsx`
**Purpose**: Basic user interaction page.
**Function**: Implements a standard web form containing text input, email logic, and a multi-line message box seamlessly blending to the surrounding dark glass theme. Included safely with an `onSubmit` handler ensuring the page doesn't forcefully refresh if a user tries to submit the form locally.
