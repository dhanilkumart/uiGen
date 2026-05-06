"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface TextInputProps {
  label: string;
  placeholder: string;
  helperText: string;
  state: string;
  bgColor: string;
  textColor: string;
  labelColor: string;
  borderColor: string;
  focusColor: string;
  borderRadius: number;
  fontFamily: string;
}

export function TextInput(p: TextInputProps) {
  const isError = p.state === "error";
  const isSuccess = p.state === "success";
  const isFocused = p.state === "focused";
  const border = isError ? "#ef4444" : isSuccess ? "#22c55e" : isFocused ? p.focusColor : p.borderColor;
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{ width: 280, color: p.textColor }}
    >
      <label style={{ fontSize: 12, color: p.labelColor, marginBottom: 6, display: "block", fontWeight: 500 }}>
        {p.label}
      </label>
      <div
        style={{
          background: p.bgColor,
          border: `1px solid ${border}`,
          borderRadius: p.borderRadius,
          padding: "10px 12px",
          fontSize: 13,
          color: p.textColor,
          opacity: 1,
          boxShadow: isFocused ? `0 0 0 3px ${p.focusColor}25` : undefined,
        }}
      >
        <span style={{ opacity: 0.5 }}>{p.placeholder}</span>
      </div>
      <p
        style={{
          fontSize: 11,
          marginTop: 6,
          color: isError ? "#ef4444" : isSuccess ? "#22c55e" : p.labelColor,
          opacity: isError || isSuccess ? 1 : 0.7,
        }}
      >
        {p.helperText}
      </p>
    </div>
  );
}
