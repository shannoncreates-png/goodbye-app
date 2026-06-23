"use client";

interface Props {
  score: number;
  maxScore: number;
}

export default function LetGoMeter({ score, maxScore }: Props) {
  const pct = Math.min(score / maxScore, 1);
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ * 0.75;
  const gap = circ - dash;
  const color = pct < 0.4 ? "#7da49a" : pct < 0.7 ? "#e8a87c" : "#c9534f";
  const label =
    pct < 0.35
      ? "Keeper"
      : pct < 0.6
      ? "On the fence"
      : pct < 0.85
      ? "Time to let go"
      : "It's begging to leave";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width={130} height={100} viewBox="0 0 130 100">
        <circle
          cx={65}
          cy={75}
          r={r}
          fill="none"
          stroke="#e8e4dd"
          strokeWidth={10}
          strokeDasharray={`${circ * 0.75} ${circ}`}
          strokeDashoffset={circ * 0.125}
          strokeLinecap="round"
          transform="rotate(180 65 75)"
        />
        <circle
          cx={65}
          cy={75}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeDasharray={`${dash} ${gap + circ * 0.25}`}
          strokeDashoffset={circ * 0.125}
          strokeLinecap="round"
          transform="rotate(180 65 75)"
          style={{ transition: "stroke-dasharray 0.5s ease, stroke 0.5s ease" }}
        />
        <text
          x={65}
          y={68}
          textAnchor="middle"
          style={{ fontSize: 22, fontFamily: "DM Serif Display", fill: color }}
        >
          {Math.round(pct * 100)}%
        </text>
        <text
          x={65}
          y={82}
          textAnchor="middle"
          style={{ fontSize: 9, fontFamily: "DM Sans", fill: "#8a8278", letterSpacing: 1 }}
        >
          LET-GO SCORE
        </text>
      </svg>
      <span
        style={{
          fontFamily: "DM Serif Display",
          fontStyle: "italic",
          color,
          fontSize: 15,
        }}
      >
        {label}
      </span>
    </div>
  );
}
