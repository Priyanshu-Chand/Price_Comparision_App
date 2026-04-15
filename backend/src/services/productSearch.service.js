const SearchHistory = require("../models/SearchHistory");
const env = require("../config/env");
const { isDatabaseConnected } = require("../config/db");
const { createEbaySource } = require("../sources/ebay.source");
const { createAmazonSource } = require("../sources/amazon.source");
const { createFlipkartSource } = require("../sources/flipkart.source");
const { createSnapdealSource } = require("../sources/snapdeal.source");

const getSources = () => [
  createEbaySource(env),
  createAmazonSource(env),
  createFlipkartSource(env),
  createSnapdealSource(env),
];

const createSourceStatus = (source, resultCount) => ({
  sourceId: source.id,
  name: source.name,
  sourceType: source.sourceType,
  status: "success",
  resultCount,
  message: "",
});

const buildSummary = (offers) => {
  const currencies = offers.reduce((accumulator, offer) => {
    accumulator[offer.currency] = (accumulator[offer.currency] || 0) + 1;
    return accumulator;
  }, {});

  const primaryCurrency =
    Object.entries(currencies).sort((left, right) => right[1] - left[1])[0]?.[0] ||
    "";

  const bestOffer = primaryCurrency
    ? offers
        .filter((offer) => offer.currency === primaryCurrency)
        .sort((left, right) => left.price - right.price)[0] || null
    : null;

  const currencyNote =
    Object.keys(currencies).length > 1
      ? `Results include multiple currencies, so the lowest offer is highlighted within ${primaryCurrency}.`
      : "";

  return {
    totalOffers: offers.length,
    platformCount: new Set(offers.map((offer) => offer.platform)).size,
    primaryCurrency,
    currencyNote,
    searchedAt: new Date().toISOString(),
    bestOffer,
  };
};

const persistSearch = async ({ query, offers, sources, summary }) => {
  if (!isDatabaseConnected()) {
    return false;
  }

  await SearchHistory.create({
    query,
    offers,
    sources,
    summary,
  });

  return true;
};

const searchProducts = async (query) => {
  const sources = getSources();
  const settledResults = await Promise.all(
    sources.map(async (source) => {
      if (!source.isAvailable()) {
        return null;
      }

      try {
        const offers = await source.search(query);

        if (!offers.length) {
          return null;
        }

        return {
          offers,
          sourceStatus: createSourceStatus(source, offers.length),
        };
      } catch (error) {
        if (env.nodeEnv !== "test") {
          console.warn(`[searchProducts] ${source.name} failed: ${error.message}`);
        }

        return null;
      }
    })
  );

  const successfulResults = settledResults.filter(Boolean);
  const offers = successfulResults
    .flatMap((result) => result.offers)
    .sort((left, right) => left.price - right.price);

  const summary = buildSummary(offers);
  const visibleSources = successfulResults.map((result) => result.sourceStatus);
  const persisted = await persistSearch({
    query,
    offers,
    sources: visibleSources,
    summary,
  });

  return {
    query,
    summary,
    offers,
    sources: visibleSources,
    persisted,
  };
};

const getRecentSearches = async (limit) => {
  if (!isDatabaseConnected()) {
    return [];
  }

  const records = await SearchHistory.find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return records.map((record) => ({
    id: String(record._id),
    query: record.query,
    searchedAt: record.summary?.searchedAt || record.createdAt,
    totalOffers: record.summary?.totalOffers || 0,
    bestOffer: record.summary?.bestOffer || null,
  }));
};

module.exports = {
  searchProducts,
  getRecentSearches,
};
