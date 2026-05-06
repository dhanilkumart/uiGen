"use client";

export const FONT_OPTIONS = [
  { name: "Inter", className: "font-sans" },
  { name: "DM Sans", className: "font-dm" },
  { name: "Sora", className: "font-sora" },
  { name: "Poppins", className: "font-poppins" },
  { name: "Manrope", className: "font-manrope" },
  { name: "System UI", className: "font-sans" },
];

export const FONT_NAMES = FONT_OPTIONS.map((f) => f.name);

export function fontClass(name: string) {
  return FONT_OPTIONS.find((f) => f.name === name)?.className ?? "font-sans";
}

export function FontControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] text-app-muted">{label}</label>
      <div className="grid grid-cols-2 gap-1">
        {FONT_OPTIONS.map((f) => (
          <button
            key={f.name}
            onClick={() => onChange(f.name)}
            className={
              "px-2 py-1.5 rounded-md text-[12px] border transition-colors text-left " +
              f.className +
              " " +
              (value === f.name
                ? "bg-app-accent/10 border-app-accent text-app-text"
                : "bg-app-elevated border-app-border text-app-muted hover:text-app-text")
            }
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}
