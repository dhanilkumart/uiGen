"use client";

import { Check } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface StepIndicatorProps {
  labels: string;
  currentStep: number;
  activeColor: string;
  completedColor: string;
  inactiveColor: string;
  textColor: string;
  fontFamily: string;
}

export function StepIndicator(p: StepIndicatorProps) {
  const items = p.labels.split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 0,
        padding: 16,
        width: 100 * items.length + 80,
      }}
    >
      {items.map((label, i) => {
        const completed = i < p.currentStep;
        const active = i === p.currentStep;
        const color = completed
          ? p.completedColor
          : active
          ? p.activeColor
          : p.inactiveColor;
        return (
          <div
            key={i}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background:
                    i === 0
                      ? "transparent"
                      : i <= p.currentStep
                      ? p.completedColor
                      : p.inactiveColor,
                }}
              />
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  background: completed
                    ? p.completedColor
                    : active
                    ? p.activeColor
                    : "transparent",
                  border: active || !completed ? `2px solid ${color}` : "none",
                  color: completed || active ? "#fff" : color,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {completed ? <Check size={13} strokeWidth={3} /> : i + 1}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background:
                    i === items.length - 1
                      ? "transparent"
                      : i < p.currentStep
                      ? p.completedColor
                      : p.inactiveColor,
                }}
              />
            </div>
            <span
              style={{
                fontSize: 11,
                marginTop: 6,
                color: p.textColor,
                opacity: active || completed ? 1 : 0.5,
                fontWeight: active ? 600 : 500,
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
