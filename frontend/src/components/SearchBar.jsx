import { useState } from "react";

/**
 * Controlled search input. Calls onSearch(term) on submit and on clear,
 * so the parent can decide how to refetch.
 */
export default function SearchBar({ initialValue = "", onSearch }) {
  const [term, setTerm] = useState(initialValue);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(term.trim());
  }

  function handleClear() {
    setTerm("");
    onSearch("");
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search by name, category, or description"
        aria-label="Search products"
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
      {term && (
        <button type="button" className="btn btn-ghost" onClick={handleClear}>
          Clear
        </button>
      )}
    </form>
  );
}
