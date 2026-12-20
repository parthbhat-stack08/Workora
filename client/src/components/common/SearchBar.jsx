
import React from "react";

const SearchBar = ({
  value,
  onChange,
  onSearch,
  placeholder = "Search jobs, companies...",
}) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full max-w-2xl bg-white rounded-xl border border-slate-200 shadow-sm p-2 focus-within:border-blue-500 transition-all"
    >
      <span className="px-3 text-slate-400 text-lg">⌕</span>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 min-w-0 px-2 py-2 outline-none text-sm text-slate-700 bg-transparent"
      />

      <button
        type="submit"
        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
