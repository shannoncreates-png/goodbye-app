"use client";

const STEPS = [
  { emoji: "👁️", text: "Identifying your item…" },
  { emoji: "🔍", text: "Searching real sold listings…" },
  { emoji: "📊", text: "Calculating market value…" },
];

interface Props {
  step: number; // 0-based index
}

export default function LoadingState({ step }: Props) {
  const current = Math.min(step, STEPS.length - 1);

  return (
    <div
      style={{
        background: "white",
        borderRadius: 16,
        padding: "28px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 36, marginBottom: 12 }}>{STEPS[current].emoji}</div>
      <p
        style={{
          fontFamily: "DM Serif Display",
          fontSize: 17,
          color: "#2d2926",
          marginBottom: 6,
        }}
      >
        {STEPS[current].text}
      </p>
      <p style={{ fontFamily: "DM Sans", fontSize: 12, color: "#8a8278" }}>
        Checking real sold listings, not guessing
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 16 }}>
        {STEPS.map((_, i) => (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              background: i <= current ? "#c9534f" : "#e8e4dd",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
