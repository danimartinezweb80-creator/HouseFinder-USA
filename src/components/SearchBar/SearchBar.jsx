import "./SearchBar.css";

function SearchBar() {
  return (
    <section className="search-section">
      <h2>Find Rental Homes</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city, state, or ZIP Code"
        />

        <button>Search</button>
      </div>
    </section>
  );
}

export default SearchBar;