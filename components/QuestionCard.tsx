"use client";

interface Option {
  label: string;
  score: number;
  emoji: string;
}

interface Question {
  id: string;
  question: string;
  options: Option[];
}

interface Props {
  q: Question;
  onAnswer: (qid: string, label: string, score: number) => void;
  selectedId?: string;
}

export default function QuestionCard({ q, onAnswer, selectedId }: Props) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 16,
        padding: "24px 28px",
        boxShadow: "0 2px 18px rgba(0,0,0,0.06)",
        marginBottom: 20,
      }}
    >
      <p
        style={{
          fontFamily: "DM Serif Display",
          fontSize: 19,
          color: "#2d2926",
          marginBottom: 16,
          lineHeight: 1.4,
        }}
      >
        {q.question}
      </p>
      <div
        className="opt-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
      >
        {q.options.map((opt) => {
          const selected = selectedId === opt.label;
          return (
            <button
              key={opt.label}
              onClick={() => onAnswer(q.id, opt.label, opt.score)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 14px",
                borderRadius: 10,
                border: selected ? "2px solid #c9534f" : "2px solid #e8e4dd",
                background: selected ? "#fff4f3" : "#faf9f7",
                cursor: "pointer",
                fontFamily: "DM Sans",
                fontSize: 13,
                color: selected ? "#c9534f" : "#5a534c",
                textAlign: "left",
                transition: "all 0.15s ease",
                fontWeight: selected ? 600 : 400,
              }}
            >
              <span style={{ fontSize: 18 }}>{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
