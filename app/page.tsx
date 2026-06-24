"use client";

import { useState, useRef, useCallback } from "react";
import { GOODBYE_QUESTIONS, MAX_SCORE } from "@/lib/questions";
import { type Currency, convertFromUSD, getCurrencySymbol } from "@/lib/currency";
import LetGoMeter from "@/components/LetGoMeter";
import QuestionCard from "@/components/QuestionCard";
import LoadingState from "@/components/LoadingState";
import ValueResult, { type ValuationResult } from "@/components/ValueResult";

const SELL_THRESHOLD_DEFAULT = 25;

interface Answer {
  label: string;
  score: number;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"questions" | "value">("questions");

  // Quiz
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [showResult, setShowResult] = useState(false);

  // Value assessor
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMediaType, setImageMediaType] = useState<string | null>(null);
  const [brandName, setBrandName] = useState("");
  const [threshold, setThreshold] = useState(SELL_THRESHOLD_DEFAULT);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [valueResult, setValueResult] = useState<ValuationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const getCurrency = (): Currency => {
    if (typeof document === "undefined") return "USD";
    const match = document.cookie.match(/preferred_currency=([^;]+)/);
    return (match?.[1] as Currency) || "USD";
  };
  const currency = getCurrency();
  const currencySymbol = getCurrencySymbol(currency);

  const totalScore = Object.values(answers).reduce((s, a) => s + a.score, 0);
  const answeredAll = Object.keys(answers).length === GOODBYE_QUESTIONS.length;
  const readyToSayGoodbye = totalScore / MAX_SCORE >= 0.5;

  function handleAnswer(qid: string, label: string, score: number) {
    setAnswers((prev) => ({ ...prev, [qid]: { label, score } }));
  }

  function handleImageFile(file: File) {
    if (!file) return;
    setValueResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setImagePreview(dataUrl);
      setImageBase64(dataUrl.split(",")[1]);
      setImageMediaType(file.type);
    };
    reader.readAsDataURL(file);
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleImageFile(file);
  }, []);

  async function handleAssess() {
    if (!imageBase64 || !brandName.trim()) return;
    setLoading(true);
    setLoadingStep(0);
    setError(null);
    setValueResult(null);

    try {
      const identifyRes = await fetch("/api/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mediaType: imageMediaType, brandName }),
      });
      if (!identifyRes.ok) throw new Error("Identification failed");
      const itemInfo = await identifyRes.json();

      setLoadingStep(1);

      const valuateRes = await fetch("/api/valuate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemInfo }),
      });
      if (!valuateRes.ok) throw new Error("Valuation failed");

      const reader = valuateRes.body?.getReader();
      const decoder = new TextDecoder();
      let result: ValuationResult | null = null;
      let streamError: string | null = null;

      if (reader) {
        outer: while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));
          for (const line of lines) {
            const raw = line.slice(6).trim();
            let parsed: Record<string, unknown>;
            try {
              parsed = JSON.parse(raw);
            } catch {
              continue;
            }
            if (parsed.step !== undefined) setLoadingStep((parsed.step as number) - 1);
            if (parsed.result) {
              result = {
                ...(parsed.result as ValuationResult),
                itemDescription: itemInfo.itemDescription,
                condition: itemInfo.condition,
              };
            }
            if (parsed.error) {
              streamError = parsed.error as string;
              break outer;
            }
            if (parsed.done) break outer;
          }
        }
      }

      if (streamError) throw new Error(streamError);

      if (result) {
        setValueResult(result);
      } else {
        throw new Error("No result received");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("assess error:", msg);
      // Show specific API errors so they're diagnosable; keep UX message for generic failures
      if (msg.includes("API key") || msg.includes("authentication") || msg.includes("401")) {
        setError("API key missing or invalid. Add ANTHROPIC_API_KEY to your .env.local file.");
      } else if (msg.includes("timeout") || msg.includes("ETIMEDOUT")) {
        setError("Request timed out — the search took too long. Try again.");
      } else if (msg.includes("web_search") || msg.includes("beta")) {
        setError(`Web search error: ${msg}`);
      } else {
        setError(`Assessment failed: ${msg.slice(0, 120)}`);
      }
    } finally {
      setLoading(false);
    }
  }

  const thresholdDisplay = convertFromUSD(threshold, currency);

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f5f2ed; }
        button:focus-visible { outline: 2px solid #c9534f; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
        @media (max-width: 520px) { .opt-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: "#f5f2ed",
          fontFamily: "DM Sans, sans-serif",
          paddingBottom: 60,
        }}
      >
        <header>
          <div style={{ background: "#2d2926", padding: "28px 24px 24px", textAlign: "center" }}>
            <p
              style={{
                fontFamily: "DM Sans",
                fontSize: 11,
                letterSpacing: 3,
                color: "#8a7e74",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              A DECLUTTERING COMPANION
            </p>
            <h1
              style={{
                fontFamily: "DM Serif Display",
                fontSize: 42,
                color: "#f5f2ed",
                fontWeight: 400,
                letterSpacing: -0.5,
                lineHeight: 1,
              }}
            >
              Goodbye,
            </h1>
            <p
              style={{
                fontFamily: "DM Serif Display",
                fontStyle: "italic",
                fontSize: 42,
                color: "#c9534f",
                fontWeight: 400,
                letterSpacing: -0.5,
                lineHeight: 1.1,
              }}
            >
              dear thing.
            </p>
            <p
              style={{
                fontFamily: "DM Sans",
                fontSize: 13,
                color: "#8a7e74",
                margin: "12px auto 0",
                maxWidth: 300,
                lineHeight: 1.6,
              }}
            >
              Figure out if it's time to part ways — and whether to sell or donate.
            </p>
          </div>

          <div style={{ display: "flex", background: "#2d2926", padding: "0 24px" }}>
            {[
              { id: "questions", label: "The Goodbye Quiz" },
              { id: "value", label: "Value Assessor" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "questions" | "value")}
                style={{
                  flex: 1,
                  padding: "12px 0",
                  background: "transparent",
                  border: "none",
                  borderBottom:
                    activeTab === tab.id ? "2px solid #c9534f" : "2px solid transparent",
                  fontFamily: "DM Sans",
                  fontSize: 13,
                  color: activeTab === tab.id ? "#f5f2ed" : "#8a7e74",
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <main>
          <div style={{ maxWidth: 600, margin: "0 auto", padding: "28px 20px 0" }}>
            {activeTab === "questions" && (
              <section aria-label="Goodbye quiz">
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
                  <LetGoMeter score={totalScore} maxScore={MAX_SCORE} />
                </div>

                {GOODBYE_QUESTIONS.map((q) => (
                  <QuestionCard
                    key={q.id}
                    q={q}
                    onAnswer={handleAnswer}
                    selectedId={answers[q.id]?.label}
                  />
                ))}

                {answeredAll && !showResult && (
                  <button
                    onClick={() => setShowResult(true)}
                    style={{
                      width: "100%",
                      padding: 16,
                      background: "#c9534f",
                      border: "none",
                      borderRadius: 12,
                      fontFamily: "DM Serif Display",
                      fontSize: 18,
                      color: "white",
                      cursor: "pointer",
                      marginTop: 4,
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.opacity = "0.88")}
                    onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    Read my verdict →
                  </button>
                )}

                {showResult && (
                  <div
                    style={{
                      background: readyToSayGoodbye ? "#fff4f3" : "#f3f7f6",
                      border: `2px solid ${readyToSayGoodbye ? "#c9534f" : "#7da49a"}`,
                      borderRadius: 16,
                      padding: "24px 28px",
                      marginTop: 4,
                      textAlign: "center",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "DM Serif Display",
                        fontSize: 28,
                        color: readyToSayGoodbye ? "#c9534f" : "#7da49a",
                        marginBottom: 10,
                      }}
                    >
                      {readyToSayGoodbye ? "This one's ready to go." : "Hold on to this one."}
                    </p>
                    <p
                      style={{
                        fontFamily: "DM Sans",
                        fontSize: 14,
                        color: "#5a534c",
                        lineHeight: 1.7,
                        marginBottom: 20,
                      }}
                    >
                      {readyToSayGoodbye
                        ? "Your answers paint a pretty clear picture. This item has served its season. Time to find it a new chapter — head to the Value Assessor to figure out whether to sell or donate."
                        : "Something's keeping you here, and that's okay. Real attachment is worth honoring. Revisit this one when you're ready — or never. That's allowed too."}
                    </p>
                    {readyToSayGoodbye && (
                      <button
                        onClick={() => setActiveTab("value")}
                        style={{
                          padding: "11px 24px",
                          background: "#c9534f",
                          border: "none",
                          borderRadius: 8,
                          fontFamily: "DM Sans",
                          fontWeight: 600,
                          fontSize: 14,
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                        Check its value →
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setAnswers({});
                        setShowResult(false);
                      }}
                      style={{
                        display: "block",
                        margin: readyToSayGoodbye ? "12px auto 0" : "0 auto",
                        padding: "10px 20px",
                        background: "transparent",
                        border: "none",
                        fontFamily: "DM Sans",
                        fontSize: 13,
                        color: "#8a8278",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      Start over with a different item
                    </button>
                  </div>
                )}
              </section>
            )}

            {activeTab === "value" && (
              <section aria-label="Value assessor">
                <div
                  style={{
                    background: "#2d2926",
                    borderRadius: 14,
                    padding: "14px 18px",
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 20 }}>✨</span>
                  <p
                    style={{
                      fontFamily: "DM Sans",
                      fontSize: 12,
                      color: "#c9b99a",
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: "#f5f2ed" }}>Live search powered.</strong> Claude
                    identifies your item from the photo, then searches real eBay sold listings and
                    resale platforms to give you an actual market price — not a guess.
                  </p>
                </div>

                <div
                  style={{
                    background: "white",
                    borderRadius: 16,
                    padding: "20px 24px",
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 12,
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontFamily: "DM Serif Display",
                        fontSize: 16,
                        color: "#2d2926",
                      }}
                    >
                      Sell threshold
                    </p>
                    <p
                      style={{
                        fontFamily: "DM Sans",
                        fontSize: 12,
                        color: "#8a8278",
                        marginTop: 2,
                      }}
                    >
                      Above this → sell. Below → donate.
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      style={{
                        fontFamily: "DM Serif Display",
                        fontSize: 22,
                        color: "#d4a017",
                      }}
                    >
                      {currencySymbol}{thresholdDisplay}
                    </span>
                    <input
                      type="range"
                      min={5}
                      max={200}
                      step={5}
                      value={threshold}
                      onChange={(e) => setThreshold(Number(e.target.value))}
                      style={{ width: 100, accentColor: "#d4a017" }}
                    />
                  </div>
                </div>

                {!imagePreview ? (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    style={{
                      background: "white",
                      border: "2px dashed #d8d2cb",
                      borderRadius: 16,
                      padding: "40px 24px",
                      textAlign: "center",
                      cursor: "pointer",
                      marginBottom: 20,
                      transition: "border-color 0.15s",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.borderColor = "#c9534f")}
                    onMouseOut={(e) => (e.currentTarget.style.borderColor = "#d8d2cb")}
                  >
                    <div style={{ fontSize: 36, marginBottom: 12 }}>📷</div>
                    <p
                      style={{
                        fontFamily: "DM Serif Display",
                        fontSize: 17,
                        color: "#2d2926",
                        marginBottom: 6,
                      }}
                    >
                      Drop a photo of your item
                    </p>
                    <p style={{ fontFamily: "DM Sans", fontSize: 12, color: "#8a8278" }}>
                      or click to choose from your library
                    </p>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleImageFile(f);
                      }}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      background: "white",
                      borderRadius: 16,
                      padding: 16,
                      marginBottom: 20,
                      position: "relative",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Item to assess"
                      style={{
                        width: "100%",
                        maxHeight: 260,
                        objectFit: "cover",
                        borderRadius: 10,
                        display: "block",
                      }}
                    />
                    <button
                      onClick={() => {
                        setImagePreview(null);
                        setImageBase64(null);
                        setValueResult(null);
                        setError(null);
                      }}
                      style={{
                        position: "absolute",
                        top: 24,
                        right: 24,
                        background: "rgba(0,0,0,0.55)",
                        border: "none",
                        borderRadius: 20,
                        color: "white",
                        fontFamily: "DM Sans",
                        fontSize: 12,
                        padding: "5px 12px",
                        cursor: "pointer",
                      }}
                    >
                      Change photo
                    </button>
                  </div>
                )}

                <div
                  style={{
                    background: "white",
                    borderRadius: 16,
                    padding: "18px 20px",
                    marginBottom: 20,
                  }}
                >
                  <label
                    style={{
                      fontFamily: "DM Sans",
                      fontSize: 11,
                      letterSpacing: 1.2,
                      textTransform: "uppercase",
                      color: "#8a8278",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Brand / Item name
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. Lululemon Define Jacket, KitchenAid stand mixer…"
                    style={{
                      width: "100%",
                      border: "none",
                      outline: "none",
                      fontFamily: "DM Sans",
                      fontSize: 15,
                      color: "#2d2926",
                      background: "transparent",
                    }}
                  />
                </div>

                {!valueResult && !loading && (
                  <button
                    onClick={handleAssess}
                    disabled={!imageBase64 || !brandName.trim()}
                    style={{
                      width: "100%",
                      padding: 16,
                      border: "none",
                      borderRadius: 12,
                      background: imageBase64 && brandName.trim() ? "#2d2926" : "#c9c4bc",
                      fontFamily: "DM Serif Display",
                      fontSize: 18,
                      color: "white",
                      cursor: imageBase64 && brandName.trim() ? "pointer" : "not-allowed",
                      marginBottom: 16,
                      transition: "background 0.15s",
                    }}
                  >
                    Search & assess this item →
                  </button>
                )}

                {loading && <LoadingState step={loadingStep} />}

                {error && (
                  <div
                    style={{
                      background: "#fff4f3",
                      border: "1.5px solid #c9534f",
                      borderRadius: 12,
                      padding: "14px 18px",
                      fontFamily: "DM Sans",
                      fontSize: 13,
                      color: "#c9534f",
                      marginBottom: 16,
                    }}
                  >
                    {error}
                  </div>
                )}

                {valueResult && (
                  <ValueResult
                    result={valueResult}
                    threshold={threshold}
                    currency={currency}
                    onReset={() => {
                      setImagePreview(null);
                      setImageBase64(null);
                      setBrandName("");
                      setValueResult(null);
                      setError(null);
                    }}
                  />
                )}
              </section>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
