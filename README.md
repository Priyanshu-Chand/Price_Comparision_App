# Price Comparison App

This is a MERN-based phase 2 price comparison project. You can search for a product by name and compare matching offers from multiple e-commerce platforms in one place.

## Current scope

- React frontend with a single search page
- Express backend with a layered folder structure
- eBay integration with API-first logic and scraper fallback
- Amazon integration through SerpApi
- Flipkart integration with Affiliate API first and Stagehand browser fallback
- Snapdeal scraper
- Normalized comparison results across sources
- MongoDB-backed recent searches when the database is connected
- No authentication, alerts, cron jobs, or notifications in this phase

## Project structure

```text
price-comparison-app/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      sources/
      utils/
  frontend/
    src/
      api/
      components/
      styles/
```

## Backend setup

1. Open `D:\price-comparison-app\backend`
2. Create `.env` from `.env.example`
3. Install dependencies with `npm install`
4. Start the server with `npm run dev`

## Frontend setup

1. Open `D:\price-comparison-app\frontend`
2. Create `.env` from `.env.example`
3. Install dependencies with `npm install`
4. Start the client with `npm run dev`

## Notes

- eBay tries the official API first when credentials are present and falls back to scraping only if the API call fails.
- Amazon uses SerpApi only. Add `AMAZON_SERPAPI_KEY` in the backend `.env` to enable Amazon results.
- Flipkart tries the official Affiliate API first and falls back to Stagehand running a local browser session.
- Flipkart Stagehand uses Gemini by default. Add `GEMINI_API_KEY`, `GOOGLE_API_KEY`, or `FLIPKART_STAGEHAND_MODEL_API_KEY` to enable it.
- Stagehand runs in `LOCAL` mode by default, so the browser opens on your own machine instead of a paid cloud browser.
- If a source fails or returns no products, it is hidden from the frontend response.
- Scrapers and browser-based flows may need small selector updates if site layouts change.
- MongoDB is optional for searching, but required if you want recent searches to stay saved.
- This version intentionally matches the current phase 2 scope only.
