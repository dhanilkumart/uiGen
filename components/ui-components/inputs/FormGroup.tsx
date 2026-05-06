"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface FormGroupProps {
  label1: string;
  label2: string;
  label3: string;
  buttonText: string;
  bgColor: string;
  inputBg: string;
  textColor: string;
  borderColor: string;
  buttonColor: string;
  buttonText_color: string;
  fontFamily: string;
}

export function FormGroup(p: FormGroupProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 14,
        padding: 22,
        width: 320,
      }}
    >
      {[p.label1, p.label2, p.label3].map((label, i) => (
        <div key={i} style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, fontWeight: 500, marginBottom: 6, display: "block" }}>
            {label}
          </label>
          <div
            style={{
              background: p.inputBg,
              border: `1px solid ${p.borderColor}`,
              borderRadius: 8,
              padding: "8px 12px",
              fontSize: 12,
              opacity: 0.6,
            }}
          >
            Enter your {label.toLowerCase()}
          </div>
        </div>
      ))}
      <button
        style={{
          width: "100%",
          marginTop: 4,
          padding: "10px",
          background: p.buttonColor,
          color: p.buttonText_color,
          border: "none",
          borderRadius: 8,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {p.buttonText}
      </button>
    </div>
  );
}
