"use client";

import { formatCurrency, type Currency } from "@/lib/currency";

export interface ValuationResult {
  estimatedValue: number;
  valueLow: number;
  valueHigh: number;
  comparableSales?: string[];
  reasoning: string;
  bestPlatform: string;
  sellability: string;
  itemDescription?: string;
  condition?: string;
}

interface Props {
  result: ValuationResult;
  threshold: number;
  currency: Currency;
  onReset: () => void;
}

export default function ValueResult({ result, threshold, currency, onReset }: Props) {
  const shouldSell = result.estimatedValue >= threshold;
  const accentColor = shouldSell ? "#d4a017" : "#7da49a";
  const bgColor = shouldSell ? "#fffbf0" : "#f3f7f6";
  const verdict = shouldSell ? "Sell it 💰" : "Donate it 💚";
  const verdictSub = shouldSell
    ? `At ~${formatCurrency(result.estimatedValue, currency)}, it's above your ${formatCurrency(threshold, currency)} threshold.`
    : `At ~${formatCurrency(result.estimatedValue, currency)}, your time is worth more. Pass it on.`;

  return (
    <div
      style={{
        background: bgColor,
        border: `2px solid ${accentColor}`,
        borderRadius: 16,
        padding: 24,
        marginTop: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "DM Serif Display",
              fontSize: 26,
              color: accentColor,
              margin: 0,
            }}
          >
            {verdict}
          </p>
          <p style={{ fontFamily: "DM Sans", fontSize: 13, color: "#6b6259", marginTop: 4 }}>
            {verdictSub}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontFamily: "DM Serif Display",
              fontSize: 28,
              color: "#2d2926",
              margin: 0,
            }}
          >
            {formatCurrency(result.valueLow, currency)}–{formatCurrency(result.valueHigh, currency)}
          </p>
          <p
            style={{
              fontFamily: "DM Sans",
              fontSize: 11,
              color: "#8a8278",
              letterSpacing: 0.5,
            }}
          >
            LIVE MARKET RANGE
          </p>
        </div>
      </div>

      {result.itemDescription && (
        <div
          style={{
            background: "rgba(255,255,255,0.6)",
            borderRadius: 10,
            padding: "10px 14px",
            margin: "14px 0 0",
          }}
        >
          <p
            style={{
              fontFamily: "DM Sans",
              fontSize: 11,
              color: "#8a8278",
              letterSpacing: 0.8,
              textTransform: "uppercase",
              marginBottom: 3,
            }}
          >
            Identified as
          </p>
          <p
            style={{
              fontFamily: "DM Sans",
              fontWeight: 600,
              fontSize: 13,
              color: "#2d2926",
              margin: 0,
            }}
          >
            {result.itemDescription}
          </p>
        </div>
      )}

      <div style={{ height: 1, background: `${accentColor}40`, margin: "16px 0" }} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 10,
          marginBottom: 14,
        }}
      >
        {[
          { label: "Condition", val: result.condition },
          { label: "Best platform", val: result.bestPlatform },
          { label: "Sellability", val: result.sellability },
        ].map(({ label, val }) => (
          <div
            key={label}
            style={{ background: "white", borderRadius: 10, padding: "10px 12px" }}
          >
            <p
              style={{
                fontFamily: "DM Sans",
                fontSize: 10,
                color: "#8a8278",
                letterSpacing: 0.8,
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              {label}
            </p>
            <p
              style={{
                fontFamily: "DM Sans",
                fontWeight: 600,
                fontSize: 13,
                color: "#2d2926",
                margin: 0,
              }}
            >
              {val}
            </p>
          </div>
        ))}
      </div>

      {result.comparableSales && result.comparableSales.length > 0 && (
        <div
          style={{
            background: "white",
            borderRadius: 10,
            padding: "12px 14px",
            marginBottom: 14,
          }}
        >
          <p
            style={{
              fontFamily: "DM Sans",
              fontSize: 10,
              color: "#8a8278",
              letterSpacing: 0.8,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Recent comparable sales
          </p>
          {result.comparableSales.map((sale, i) => (
            <p
              key={i}
              style={{
                fontFamily: "DM Sans",
                fontSize: 12,
                color: "#5a534c",
                margin: "4px 0",
                paddingLeft: 8,
                borderLeft: `2px solid ${accentColor}`,
              }}
            >
              {sale}
            </p>
          ))}
        </div>
      )}

      <p
        style={{
          fontFamily: "DM Sans",
          fontSize: 13,
          color: "#5a534c",
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        {result.reasoning}
      </p>

      <button
        onClick={onReset}
        style={{
          marginTop: 16,
          padding: "10px 20px",
          background: "transparent",
          border: `1.5px solid ${accentColor}`,
          borderRadius: 8,
          fontFamily: "DM Sans",
          fontSize: 13,
          color: accentColor,
          cursor: "pointer",
          fontWeight: 500,
        }}
      >
        Assess another item →
      </button>
    </div>
  );
}
