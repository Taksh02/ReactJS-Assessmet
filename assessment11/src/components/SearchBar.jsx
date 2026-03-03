import { useEffect, useRef } from "react";

function SearchBar({ search, setSearch, category, setCategory }) {
  const inputRef = useRef(null);

  // Auto focus
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="search-container">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="jewelery">Jewellery</option>
        <option value="electronics">Electronics</option>
      </select>
    </div>
  );
}

export default SearchBar;