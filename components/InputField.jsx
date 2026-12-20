import React from "react";

export default function InputField({
  label = "Email",
  placeholder = "you@example.com",
  type = "text",
  value,
  helperText = "",
  error = "",
  disabled = false,
  onChange,
}) {
  const id = `input-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="flex w-full max-w-sm flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={[
          "rounded-lg border bg-white px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2",
          "dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500",
          error
            ? "border-red-500 focus:ring-red-300"
            : "border-slate-300 focus:ring-indigo-400 dark:border-slate-600",
          disabled ? "cursor-not-allowed opacity-50" : "",
        ].join(" ")}
      />
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : helperText ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
}
