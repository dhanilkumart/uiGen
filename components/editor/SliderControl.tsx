"use client";

export function SliderControl({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-[12px] text-app-muted">{label}</label>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="w-16 bg-app-elevated border border-app-border rounded-md px-2 py-0.5 text-[11px] text-app-text font-mono text-right focus-accent"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          type="range"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="uic-slider flex-1"
        />
        {unit && (
          <span className="text-[10px] text-app-muted font-mono w-6 text-right">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
