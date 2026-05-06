"use client";

export interface KeyboardBadgeProps {
  keys: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontSize: number;
}

export function KeyboardBadge(p: KeyboardBadgeProps) {
  const keys = p.keys.split(/\s*\+\s*/).filter(Boolean);
  return (
    <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
      {keys.map((k, i) => (
        <kbd
          key={i}
          style={{
            background: p.bgColor,
            color: p.textColor,
            border: `1px solid ${p.borderColor}`,
            borderBottomWidth: 2,
            padding: "3px 8px",
            borderRadius: 6,
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            fontSize: p.fontSize,
            fontWeight: 600,
            minWidth: 22,
            textAlign: "center",
            display: "inline-block",
            lineHeight: 1.2,
          }}
        >
          {k}
        </kbd>
      ))}
    </span>
  );
}
