function SearchForm({ value, onChange, onSubmit, isLoading }) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <label className="search-label" htmlFor="product-query">
        Product
      </label>

      <div className="search-input-row">
        <input
          id="product-query"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Try iPhone 15, running shoes, gaming laptop..."
          className="search-input"
        />

        <button type="submit" className="search-button" disabled={isLoading}>
          {isLoading ? "Searching..." : "Compare prices"}
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
