import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className = "",
  ...props
}: InputProps) {
  const errorClasses = error
    ? "border-red-300 focus:ring-red-500 focus:border-red-500"
    : "border-slate-300 focus:ring-blue-600 focus:border-blue-600";

  return (
    <div>
      {label && (
        <label
          htmlFor={props.id}
          className="block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}
      <div className={label ? "mt-1" : ""}>
        <input
          {...props}
          className={`block w-full px-3 py-3 border rounded-lg shadow-sm placeholder-slate-400 focus:ring-2 ${errorClasses} sm:text-sm ${className}`}
        />
        {error ? (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : helperText ? (
          <p className="mt-1 text-sm text-slate-500">{helperText}</p>
        ) : null}
      </div>
    </div>
  );
}

