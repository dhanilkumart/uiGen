"use client";

export function TextControl({
  label,
  value,
  onChange,
  multiline = false,
  maxLength,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-[12px] text-app-muted">{label}</label>
        {maxLength && (
          <span className="text-[10px] text-app-muted font-mono">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          rows={3}
          className="w-full bg-app-elevated border border-app-border rounded-lg px-2.5 py-1.5 text-[12px] text-app-text resize-none focus-accent"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          className="w-full bg-app-elevated border border-app-border rounded-lg px-2.5 py-1.5 text-[12px] text-app-text focus-accent"
        />
      )}
    </div>
  );
}
