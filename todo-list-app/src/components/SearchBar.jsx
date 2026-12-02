
import { FiSearch, FiX } from "react-icons/fi";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search tasks by title or description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setSearch("")}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
