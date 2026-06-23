import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Goodbye, dear thing.",
  description: "Guides on decluttering, resale tips, and the quiet relief of an empty shelf.",
};

export default function Blog() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f2ed",
        fontFamily: "DM Sans, sans-serif",
        display: "flex",
        flexDirection: "column",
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

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "DM Serif Display",
            fontSize: 38,
            color: "#2d2926",
            marginBottom: 16,
          }}
        >
          Stories about letting go.
        </h1>
        <p
          style={{
            fontFamily: "DM Sans",
            fontSize: 15,
            color: "#8a8278",
            lineHeight: 1.7,
            maxWidth: 380,
          }}
        >
          Coming soon — guides on decluttering, resale tips, and the quiet relief of an empty
          shelf.
        </p>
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
