import type { ReactElement } from "react";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Shared OG card. Satori (which next/og uses) supports a flexbox subset of CSS
 * only, so this is deliberately plain: every element holding more than one
 * child is an explicit flex container.
 */
export function OgFrame({
  eyebrow,
  title,
  description,
  tags = [],
}: {
  eyebrow: string;
  title: string;
  description: string;
  tags?: readonly string[];
}): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: "#07030f",
        backgroundImage:
          "radial-gradient(circle at 12% 12%, rgba(124,58,237,0.38), transparent 46%), radial-gradient(circle at 88% 78%, rgba(34,211,238,0.20), transparent 46%)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#67e8f9",
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: title.length > 26 ? 66 : 82,
            fontWeight: 700,
            lineHeight: 1.06,
            color: "#ffffff",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 30,
            lineHeight: 1.4,
            color: "#b9b3cc",
            maxWidth: 940,
          }}
        >
          {description}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex" }}>
          {tags.slice(0, 4).map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                marginRight: 12,
                padding: "8px 18px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "rgba(255,255,255,0.05)",
                fontSize: 22,
                color: "#d8d3e6",
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#8f88a6" }}>victor@antunes-lab</div>
      </div>
    </div>
  );
}
