import React from "react";

const variants = {
  primary:
    "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-400 dark:bg-indigo-500 dark:hover:bg-indigo-400",
  secondary:
    "bg-slate-200 text-slate-900 hover:bg-slate-300 focus-visible:ring-slate-400 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600",
  outline:
    "border border-indigo-600 text-indigo-600 hover:bg-indigo-50 focus-visible:ring-indigo-400 dark:border-indigo-400 dark:text-indigo-300 dark:hover:bg-slate-800",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-400",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

export default function Button({
  label = "Button",
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  onClick,
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={[
        "rounded-lg font-semibold transition focus:outline-none focus-visible:ring-2",
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
      ].join(" ")}
    >
      {label}
    </button>
  );
}
