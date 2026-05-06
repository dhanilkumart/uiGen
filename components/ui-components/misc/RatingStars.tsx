"use client";

import { Star } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface RatingStarsProps {
  rating: number;
  showText: boolean;
  text: string;
  starColor: string;
  textColor: string;
  trackColor: string;
  size: number;
  fontFamily: string;
}

export function RatingStars(p: RatingStarsProps) {
  const stars = Array.from({ length: 5 });
  const r = Math.max(0, Math.min(5, p.rating));
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
    >
      <div style={{ display: "inline-flex", gap: 2, position: "relative" }}>
        {stars.map((_, i) => {
          const fill = Math.max(0, Math.min(1, r - i));
          return (
            <span
              key={i}
              style={{ position: "relative", width: p.size, height: p.size }}
            >
              <Star
                size={p.size}
                color={p.trackColor}
                fill={p.trackColor}
                style={{ position: "absolute", left: 0, top: 0 }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: `${fill * 100}%`,
                  height: "100%",
                  overflow: "hidden",
                }}
              >
                <Star
                  size={p.size}
                  color={p.starColor}
                  fill={p.starColor}
                />
              </span>
            </span>
          );
        })}
      </div>
      {p.showText && (
        <span style={{ fontSize: 13, color: p.textColor }}>
          <strong style={{ fontWeight: 600 }}>{r.toFixed(1)}</strong>{" "}
          <span style={{ opacity: 0.6 }}>{p.text}</span>
        </span>
      )}
    </div>
  );
}
