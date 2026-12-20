import React from "react";

const Button = ({
  children,
  variant = "primary",
  type = "button",
  onClick,
  disabled = false,
  className = "",
  ...props
}) => {
  const styles = {
    primary: {
      background: "#2563eb",
      color: "#ffffff",
      border: "1px solid #2563eb",
    },
    secondary: {
      background: "#ffffff",
      color: "#1e293b",
      border: "1px solid #cbd5e1",
    },
    danger: {
      background: "#dc2626",
      color: "#ffffff",
      border: "1px solid #dc2626",
    },
    outline: {
      background: "transparent",
      color: "#2563eb",
      border: "1px solid #2563eb",
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        ...styles[variant],
        padding: "11px 22px",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        transition: "all 0.2s ease",
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;