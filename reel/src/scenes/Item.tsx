import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";

// Riga che entra da destra con fade. Va messa dentro <Sequence from={...} layout="none">
export const Item: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Riga"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "26px 36px",
        borderRadius: 24,
        backgroundColor: dark ? "rgba(255,255,255,0.06)" : "#FFFFFF",
        border: dark ? "2px solid rgba(255,255,255,0.12)" : "2px solid #DCEBEA",
        fontSize: 44,
        fontWeight: 700,
        color: dark ? "#FFFFFF" : "#16191C",
        opacity: interpolate(frame, [0, 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [0, 18], ["80px 0px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

export const Dot: React.FC = () => (
  <div style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: "#12A3A3", flexShrink: 0 }} />
);
