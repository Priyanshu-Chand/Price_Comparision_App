const dotenv = require("dotenv");

dotenv.config();

const toBoolean = (value, fallback = false) => {
  if (value === undefined) {
    return fallback;
  }

  return value === "true";
};

const toNumber = (value, fallback) => {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) ? parsedValue : fallback;
};

const toArray = (value, fallback = []) => {
  if (!value) {
    return fallback;
  }

  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const normalizeAmazonDomain = (value) =>
  String(value || "amazon.in")
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .trim();

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: toNumber(process.env.PORT, 5000),
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  mongoUri: process.env.MONGODB_URI || "",
  requestTimeoutMs: toNumber(process.env.REQUEST_TIMEOUT_MS, 12000),
  maxResultsPerSource: toNumber(process.env.MAX_RESULTS_PER_SOURCE, 6),
  scraperUserAgent:
    process.env.SCRAPER_USER_AGENT ||
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  playwright: {
    headless: toBoolean(process.env.PLAYWRIGHT_HEADLESS, true),
    launchTimeoutMs: toNumber(process.env.PLAYWRIGHT_LAUNCH_TIMEOUT_MS, 30000),
    navigationTimeoutMs: toNumber(process.env.PLAYWRIGHT_NAVIGATION_TIMEOUT_MS, 30000),
    browserChannels: toArray(process.env.PLAYWRIGHT_BROWSER_CHANNELS, [
      "chrome",
      "msedge",
    ]),
    executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || "",
    storageStatePath: process.env.PLAYWRIGHT_STORAGE_STATE_PATH || "",
  },
  sources: {
    ebay: {
      enabled: toBoolean(process.env.ENABLE_EBAY_SOURCE, true),
      clientId: process.env.EBAY_CLIENT_ID || "",
      clientSecret: process.env.EBAY_CLIENT_SECRET || "",
      environment: process.env.EBAY_ENVIRONMENT || "auto",
      marketplaceId: process.env.EBAY_MARKETPLACE_ID || "EBAY_US",
    },
    amazon: {
      enabled: toBoolean(process.env.ENABLE_AMAZON_SOURCE, true),
      serpApiKey: process.env.AMAZON_SERPAPI_KEY || process.env.SERPAPI_KEY || "",
      serpApiBaseUrl:
        process.env.AMAZON_SERPAPI_BASE_URL || "https://serpapi.com/search.json",
      amazonDomain: normalizeAmazonDomain(
        process.env.AMAZON_SERPAPI_DOMAIN || process.env.AMAZON_MARKETPLACE || "amazon.in"
      ),
      language: process.env.AMAZON_SERPAPI_LANGUAGE || "en_IN",
    },
    flipkart: {
      enabled: toBoolean(process.env.ENABLE_FLIPKART_SOURCE, true),
      affiliateId: process.env.FLIPKART_AFFILIATE_ID || "",
      affiliateToken: process.env.FLIPKART_AFFILIATE_TOKEN || "",
      stagehand: {
        env: process.env.FLIPKART_STAGEHAND_ENV || "LOCAL",
        model: process.env.FLIPKART_STAGEHAND_MODEL || "google/gemini-2.5-flash",
        modelApiKey:
          process.env.FLIPKART_STAGEHAND_MODEL_API_KEY ||
          process.env.GEMINI_API_KEY ||
          process.env.GOOGLE_API_KEY ||
          process.env.OPENAI_API_KEY ||
          "",
        headless: toBoolean(process.env.FLIPKART_STAGEHAND_HEADLESS, true),
        executablePath:
          process.env.FLIPKART_STAGEHAND_EXECUTABLE_PATH ||
          process.env.PLAYWRIGHT_EXECUTABLE_PATH ||
          "",
        userDataDir: process.env.FLIPKART_STAGEHAND_USER_DATA_DIR || "",
        locale: process.env.FLIPKART_STAGEHAND_LOCALE || "en-IN",
        timeoutMs: toNumber(process.env.FLIPKART_STAGEHAND_TIMEOUT_MS, 45000),
      },
    },
    snapdeal: {
      enabled: toBoolean(process.env.ENABLE_SNAPDEAL_SOURCE, true),
    },
  },
};

module.exports = env;
