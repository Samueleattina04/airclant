import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";

export const Valori = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Valori"
      style={{ backgroundColor: "#16191C", fontFamily: "Manrope", justifyContent: "center", padding: "0 100px" }}
    >
      <Interactive.Div
        name="Qualità"
        style={{
          fontSize: 140,
          fontWeight: 800,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [0, 20], ["-80px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Qualità.
      </Interactive.Div>
      <Interactive.Div
        name="Professionalità"
        style={{
          fontSize: 106,
          fontWeight: 800,
          color: "#FFFFFF",
          opacity: interpolate(frame, [14, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [14, 34], ["-80px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Professionalità.
      </Interactive.Div>
      <Interactive.Div
        name="Lealtà"
        style={{
          fontSize: 140,
          fontWeight: 800,
          color: "#FFFFFF",
          opacity: interpolate(frame, [28, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [28, 48], ["-80px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Lealtà.
      </Interactive.Div>
      <Interactive.Div
        name="Chiusura"
        style={{
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.3,
          color: "#12A3A3",
          marginTop: 72,
          opacity: interpolate(frame, [48, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        Un servizio Premium, prima e dopo la vendita.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
