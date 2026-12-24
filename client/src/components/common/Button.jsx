import React from "react";

const Button = ({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  className = "",
  ...props
}) => {
  const variants = {
    primary: "bg-blue-600 text-white border-blue-600 hover:bg-blue-700",
    secondary: "bg-white text-slate-800 border-slate-300 hover:bg-slate-50",
    danger: "bg-red-600 text-white border-red-600 hover:bg-red-700",
    outline: "bg-transparent text-blue-700 border-blue-600 hover:bg-blue-50",
  };
  const sizes = {
    small: "px-3 py-2 text-sm",
    medium: "px-5 py-3 text-sm",
    large: "px-6 py-3.5 text-base",
  };

  return (
    <button
      {...props}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant] || variants.primary} ${sizes[size] || sizes.medium} ${className}`}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      {children}
    </button>
  );
};

export default Button;
