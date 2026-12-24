import React, { useId, useState } from "react";

const SearchBar = ({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  onClear,
  placeholder = "Search jobs, companies...",
  label = "Search jobs and companies",
  className = "",
}) => {
  const inputId = useId();
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value ?? "" : internalValue;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(currentValue);
  };

  const handleClear = () => {
    if (!isControlled) setInternalValue("");
    onClear?.();
  };

  const handleChange = (event) => {
    if (!isControlled) setInternalValue(event.target.value);
    onChange?.(event);
  };

  return (
    <form
      role="search"
      aria-label={label}
      onSubmit={handleSubmit}
      className={`flex w-full max-w-2xl items-center gap-2 rounded-xl border border-slate-300 bg-white p-2 shadow-sm transition-colors focus-within:border-blue-600 ${className}`}
    >
      <label htmlFor={inputId} className="sr-only">{label}</label>
      <span aria-hidden="true" className="px-2 text-slate-500">⌕</span>
      <input
        id={inputId}
        name="search"
        type="search"
        value={currentValue}
        onChange={handleChange}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent px-2 py-2 text-slate-900 outline-none placeholder:text-slate-500"
      />
      {currentValue && (!isControlled || onClear) && (
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg px-2 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          Clear
        </button>
      )}
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
