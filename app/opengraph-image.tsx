import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          background:
            "radial-gradient(circle at top left, rgba(99,103,255,0.35), transparent 35%), linear-gradient(180deg, #091021 0%, #070b18 100%)",
          color: "white",
          padding: "56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 36,
            background: "rgba(11,18,36,0.78)",
            padding: 42,
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", width: "60%" }}>
            <div
              style={{
                color: "#AACDDC",
                fontSize: 20,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
              }}
            >
              Nikhil Library
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 60,
                lineHeight: 1.05,
                fontWeight: 700,
              }}
            >
              Modern library management system for automated operations.
            </div>
            <div
              style={{
                marginTop: 20,
                fontSize: 24,
                lineHeight: 1.4,
                color: "#C7D0EE",
              }}
            >
              Book inventory management, user records, reservations, borrowing, analytics,
              and fine calculation in one platform.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "32%",
              gap: 16,
            }}
          >
            {["2.4M+ Books Managed", "185K+ Active Members", "9.8M+ Transactions"].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    borderRadius: 24,
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.05)",
                    padding: "18px 22px",
                    fontSize: 24,
                  }}
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
