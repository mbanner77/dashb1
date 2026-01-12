"use client";

import { ChangeEvent } from "react";

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "date" | "datetime-local";
  label?: string;
  error?: string;
  className?: string;
}

export function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  label,
  error,
  className = ""
}: InputProps): JSX.Element {
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    onChange(e.target.value);
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", gap: "4px" }}
      className="space-y-1.5"
    >
      {label && (
        <label
          style={{ fontSize: "14px", color: "#a1a1aa" }}
          className="block text-sm font-medium text-zinc-400"
        >
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px 16px",
          backgroundColor: "#18181b",
          borderRadius: "12px",
          border: `1px solid ${error ? "#ef4444" : "#27272a"}`,
          color: "#ffffff",
          outline: "none"
        }}
        className={`w-full px-4 py-3 bg-zinc-900 border rounded-xl text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
          error ? "border-red-500" : "border-zinc-800 focus:border-blue-500"
        } ${className ?? ""}`}
      />
      {error && (
        <p
          style={{ fontSize: "12px", color: "#ef4444" }}
          className="text-sm text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}