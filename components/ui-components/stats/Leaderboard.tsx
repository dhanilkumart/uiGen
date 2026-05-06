"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface LeaderboardProps {
  player1: string;
  player2: string;
  player3: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  barColor: string;
  rank1Color: string;
  fontFamily: string;
}

const PALETTE = [
  ["#F59E0B", "#EF4444"],
  ["#6366F1", "#A855F7"],
  ["#22C55E", "#10B981"],
];

function parseLine(line: string) {
  const [name, scoreStr] = line.split("|").map((s) => s?.trim() ?? "");
  return { name: name || "Player", score: Number(scoreStr) || 0 };
}

export function Leaderboard(p: LeaderboardProps) {
  const rows = [p.player1, p.player2, p.player3].map(parseLine);
  const max = Math.max(...rows.map((r) => r.score), 1);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 14,
        padding: 16,
        width: 360,
      }}
    >
      {rows.map((r, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 4px",
            borderBottom: i < rows.length - 1 ? `1px solid ${p.borderColor}` : "none",
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              background: i === 0 ? p.rank1Color : "transparent",
              color: i === 0 ? "#fff" : p.textColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            {i + 1}
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${PALETTE[i][0]}, ${PALETTE[i][1]})`,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            {r.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
          </div>
          <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{r.name}</span>
          <div style={{ flex: 1, height: 6, background: p.borderColor, borderRadius: 999 }}>
            <div
              style={{
                height: "100%",
                width: `${(r.score / max) * 100}%`,
                background: i === 0 ? p.rank1Color : p.barColor,
                borderRadius: 999,
                transition: "width 0.5s",
              }}
            />
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, fontFeatureSettings: '"tnum"', minWidth: 40, textAlign: "right" }}>
            {r.score}
          </span>
        </div>
      ))}
    </div>
  );
}
