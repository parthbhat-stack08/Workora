import React from "react";

const Input = ({
  label,
  name,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  className = "",
  ...props
}) => {
  const inputId = id || name;
  const errorId = error && inputId ? `${inputId}-error` : undefined;
  const helperId = helperText && inputId ? `${inputId}-help` : undefined;
  const describedBy = [props["aria-describedby"], helperId, errorId]
    .filter(Boolean)
    .flatMap((idList) => idList.split(/\s+/))
    .filter((id, index, ids) => ids.indexOf(id) === index)
    .join(" ") || undefined;

  return (
    <div className={`w-full ${className}`}>
      {label && inputId && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-slate-700">
          {label}
          {required && <span aria-hidden="true" className="text-red-600"> *</span>}
        </label>
      )}
      <input
        {...props}
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`w-full rounded-xl border px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:border-blue-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 ${error ? "border-red-600" : "border-slate-300"}`}
      />
      {helperText && <p id={helperId} className="mt-1 text-sm text-slate-600">{helperText}</p>}
      {error && <p id={errorId} role="alert" className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
};

export default Input;
