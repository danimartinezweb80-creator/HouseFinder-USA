import "./SearchBar.css";

function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <section className="search-section">
      <h2>Find Rental Homes</h2>

      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by city, state, or ZIP Code"
        />

        <select>
          <option value="">All Cities</option>
          <option value="Dallas">Dallas</option>
          <option value="Miami">Miami</option>
          <option value="Los Angeles">Los Angeles</option>
        </select>

        <button>Search</button>
      </div>
    </section>
  );
}

export default SearchBar;