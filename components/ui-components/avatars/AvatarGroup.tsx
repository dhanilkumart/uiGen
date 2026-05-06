"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface AvatarGroupProps {
  bgColor: string;
  textColor: string;
  borderColor: string;
  accentColor: string;
  fontFamily: string;
  member1: string;
  member2: string;
  member3: string;
  member4: string;
}

const PALETTE = [
  ["#6366F1", "#A855F7"],
  ["#22C55E", "#10B981"],
  ["#F59E0B", "#EF4444"],
  ["#EC4899", "#F43F5E"],
];

const STATUSES = ["online", "online", "away", "offline"];

function parseLine(line: string) {
  const [name, role] = line.split("|").map((s) => s?.trim() ?? "");
  return { name: name || "Unknown", role: role || "Member" };
}

export function AvatarGroup(p: AvatarGroupProps) {
  const lines = [p.member1, p.member2, p.member3, p.member4].map(parseLine);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 14,
        padding: 12,
        width: 280,
      }}
    >
      {lines.map((m, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 4px",
            borderBottom:
              i < lines.length - 1 ? `1px solid ${p.borderColor}` : "none",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                background: `linear-gradient(135deg, ${PALETTE[i][0]}, ${PALETTE[i][1]})`,
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {m.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <span
              style={{
                position: "absolute",
                bottom: -1,
                right: -1,
                width: 9,
                height: 9,
                borderRadius: 999,
                background:
                  STATUSES[i] === "online"
                    ? p.accentColor
                    : STATUSES[i] === "away"
                    ? "#F59E0B"
                    : "#94A3B8",
                border: `2px solid ${p.bgColor}`,
              }}
            />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.2 }}>
              {m.name}
            </div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>{m.role}</div>
          </div>
          <span
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 1,
              opacity: 0.5,
            }}
          >
            {STATUSES[i]}
          </span>
        </div>
      ))}
    </div>
  );
}
