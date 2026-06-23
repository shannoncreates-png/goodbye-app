import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works — Goodbye, dear thing.",
  description:
    "Learn how the Goodbye Quiz scores your attachment and how the AI value tool searches real sold listings to price your item.",
};

const faqs = [
  {
    q: "What is Goodbye, dear thing?",
    a: "A free decluttering tool that helps you decide whether to keep, sell, or donate items using 10 psychology-backed questions and live AI-powered resale pricing.",
  },
  {
    q: "How does the value tool work?",
    a: "You upload a photo and optionally type the brand or item details. Claude AI identifies the item, then searches real recently-sold listings on eBay and Poshmark to determine actual current market value.",
  },
  {
    q: "Is it free to use?",
    a: "Yes, completely free.",
  },
  {
    q: "What kinds of items can I assess?",
    a: "Clothing, electronics, furniture, kitchenware, sports equipment, accessories, books, toys — anything with a resale market.",
  },
  {
    q: "How accurate is the valuation?",
    a: "It's based on real recent sold listings rather than estimates, so it's typically within 15–20% of what you'd actually sell for.",
  },
];

export default function HowItWorks() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f2ed",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: 80,
      }}
    >
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; }`}</style>

      <header style={{ background: "#2d2926", padding: "28px 24px 32px", textAlign: "center" }}>
        <a
          href="/"
          style={{
            fontFamily: "DM Serif Display",
            fontSize: 22,
            color: "#f5f2ed",
            textDecoration: "none",
          }}
        >
          Goodbye, <em style={{ color: "#c9534f" }}>dear thing.</em>
        </a>
      </header>

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "52px 24px 0" }}>
        <h1
          style={{
            fontFamily: "DM Serif Display",
            fontSize: 38,
            color: "#2d2926",
            marginBottom: 8,
            lineHeight: 1.15,
          }}
        >
          How it works
        </h1>
        <p
          style={{
            fontFamily: "DM Sans",
            fontSize: 15,
            color: "#5a534c",
            lineHeight: 1.7,
            marginBottom: 48,
          }}
        >
          Two tools. One decision.
        </p>

        <section style={{ marginBottom: 52 }}>
          <h2
            style={{
              fontFamily: "DM Serif Display",
              fontSize: 26,
              color: "#2d2926",
              marginBottom: 16,
            }}
          >
            The Goodbye Quiz
          </h2>
          <p
            style={{
              fontFamily: "DM Sans",
              fontSize: 15,
              color: "#5a534c",
              lineHeight: 1.7,
              marginBottom: 16,
            }}
          >
            Ten questions designed to surface your real relationship with an item — not what you
            think you should feel, but what you actually do. Each question targets a different
            dimension of attachment: recency of use, replacement instinct, emotional response,
            future utility, and social perception.
          </p>
          <p
            style={{
              fontFamily: "DM Sans",
              fontSize: 15,
              color: "#5a534c",
              lineHeight: 1.7,
              marginBottom: 24,
            }}
          >
            Every answer carries a score from 0 (strong keeper signal) to 5 (strong let-go signal).
            The Let-Go Meter fills in real time as you answer. A total score at or above 50% of the
            maximum triggers the "ready to go" verdict.
          </p>
          <div
            style={{
              background: "white",
              borderRadius: 16,
              padding: "20px 24px",
              boxShadow: "0 2px 18px rgba(0,0,0,0.06)",
            }}
          >
            <p
              style={{
                fontFamily: "DM Sans",
                fontSize: 12,
                color: "#8a8278",
                letterSpacing: 1,
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              The scoring logic
            </p>
            {[
              ["0–34%", "Keeper — real attachment here"],
              ["35–59%", "On the fence — worth sitting with"],
              ["60–84%", "Time to let go"],
              ["85–100%", "It's begging to leave"],
            ].map(([range, label]) => (
              <div
                key={range}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: "1px solid #f0ece7",
                }}
              >
                <span
                  style={{ fontFamily: "DM Serif Display", fontSize: 15, color: "#c9534f" }}
                >
                  {range}
                </span>
                <span style={{ fontFamily: "DM Sans", fontSize: 13, color: "#5a534c" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 52 }}>
          <h2
            style={{
              fontFamily: "DM Serif Display",
              fontSize: 26,
              color: "#2d2926",
              marginBottom: 16,
            }}
          >
            The Value Assessor
          </h2>
          <p
            style={{
              fontFamily: "DM Sans",
              fontSize: 15,
              color: "#5a534c",
              lineHeight: 1.7,
              marginBottom: 16,
            }}
          >
            This is an AI vision + live web search pipeline — not a price database, not a reverse
            image search, not a guess.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              {
                n: "1",
                title: "You upload a photo",
                body: "Drag and drop or pick from your library. A brand name or item description helps, but isn't required.",
              },
              {
                n: "2",
                title: "Claude identifies the item",
                body: "Claude's vision model analyzes the photo alongside your description. It identifies brand, model, color, size, condition — and generates a precise search query optimized for resale platforms.",
              },
              {
                n: "3",
                title: "Live search of real sold listings",
                body: "Claude then uses that search query to find actual recent sold listings on eBay, Poshmark, Depop, and similar platforms. It reads 3–5 comparable sales and uses them as evidence.",
              },
              {
                n: "4",
                title: "Evidence-based valuation",
                body: "The result includes a price range, the comparable sales found, best platform recommendation, and a sell vs. donate verdict based on your threshold.",
              },
            ].map(({ n, title, body }) => (
              <div
                key={n}
                style={{
                  background: "white",
                  borderRadius: 16,
                  padding: "18px 20px",
                  boxShadow: "0 2px 18px rgba(0,0,0,0.06)",
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontFamily: "DM Serif Display",
                    fontSize: 22,
                    color: "#c9534f",
                    flexShrink: 0,
                    lineHeight: 1,
                    marginTop: 2,
                  }}
                >
                  {n}
                </span>
                <div>
                  <p
                    style={{
                      fontFamily: "DM Serif Display",
                      fontSize: 17,
                      color: "#2d2926",
                      marginBottom: 6,
                    }}
                  >
                    {title}
                  </p>
                  <p
                    style={{ fontFamily: "DM Sans", fontSize: 13, color: "#5a534c", lineHeight: 1.6 }}
                  >
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 52 }}>
          <h2
            style={{
              fontFamily: "DM Serif Display",
              fontSize: 26,
              color: "#2d2926",
              marginBottom: 24,
            }}
          >
            Frequently asked questions
          </h2>
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              style={{
                background: "white",
                borderRadius: 12,
                marginBottom: 10,
                padding: "16px 20px",
                boxShadow: "0 2px 18px rgba(0,0,0,0.04)",
              }}
            >
              <summary
                style={{
                  fontFamily: "DM Serif Display",
                  fontSize: 16,
                  color: "#2d2926",
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                {q}
                <span style={{ color: "#c9534f", fontSize: 20, flexShrink: 0, marginLeft: 12 }}>
                  +
                </span>
              </summary>
              <p
                style={{
                  fontFamily: "DM Sans",
                  fontSize: 14,
                  color: "#5a534c",
                  lineHeight: 1.7,
                  marginTop: 12,
                }}
              >
                {a}
              </p>
            </details>
          ))}
        </section>
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "32px 24px",
          fontFamily: "DM Sans",
          fontSize: 14,
          color: "#444444",
        }}
      >
        © 2026 Goodbye, dear thing.
      </footer>
    </div>
  );
}
