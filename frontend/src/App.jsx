import { useEffect, useState } from "react";

import { fetchRecentSearches, getApiErrorMessage, searchProducts } from "./api/products";
import OfferCard from "./components/OfferCard";
import RecentSearches from "./components/RecentSearches";
import ResultsSummary from "./components/ResultsSummary";
import SearchForm from "./components/SearchForm";
import SourceStatusList from "./components/SourceStatusList";

function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isRecentLoading, setIsRecentLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadRecentSearches = async () => {
      try {
        const items = await fetchRecentSearches();
        setRecentSearches(items);
      } catch (error) {
        setRecentSearches([]);
      } finally {
        setIsRecentLoading(false);
      }
    };

    loadRecentSearches();
  }, []);

  const runSearch = async (searchQuery) => {
    const trimmedQuery = searchQuery.trim();

    if (trimmedQuery.length < 2) {
      setErrorMessage("Enter at least 2 characters.");
      return;
    }

    setIsSearching(true);
    setErrorMessage("");

    try {
      const data = await searchProducts(trimmedQuery);
      setResult(data);

      const items = await fetchRecentSearches();
      setRecentSearches(items);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await runSearch(query);
  };

  const handleReuseSearch = async (searchQuery) => {
    setQuery(searchQuery);
    await runSearch(searchQuery);
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Price Comparison</p>
          <h1>Find the same product across different stores.</h1>
          <p className="hero-text">
            Search once and compare matching offers from the platforms that are
            available right now.
          </p>
        </div>

        <SearchForm
          value={query}
          onChange={setQuery}
          onSubmit={handleSubmit}
          isLoading={isSearching}
        />

        {errorMessage ? <p className="error-banner">{errorMessage}</p> : null}
      </section>

      <RecentSearches items={recentSearches} onReuse={handleReuseSearch} />

      {isRecentLoading ? <p className="loading-copy">Loading recent searches...</p> : null}

      {result ? (
        <>
          <ResultsSummary summary={result.summary} query={result.query} />
          <SourceStatusList items={result.sources} />

          <section className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Offers</p>
                <h2 className="panel-title">Offers from available platforms</h2>
              </div>
            </div>

            {result.offers.length ? (
              <div className="offer-grid">
                {result.offers.map((offer) => {
                  const isBestOffer =
                    result.summary?.bestOffer?.productUrl === offer.productUrl;

                  return (
                    <OfferCard
                      key={`${offer.sourceId}-${offer.productUrl}`}
                      offer={offer}
                      isBestOffer={isBestOffer}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="loading-copy">
                No matching products showed up this time. Try a different product
                name or check whether a source is turned off.
              </p>
            )}
          </section>
        </>
      ) : (
        <section className="panel panel--empty">
          <p className="loading-copy">
            Search for a product to compare offers from eBay, Amazon, Flipkart,
            Snapdeal, and any other active sources.
          </p>
        </section>
      )}
    </main>
  );
}

export default App;
