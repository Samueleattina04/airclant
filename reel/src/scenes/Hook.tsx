import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";

export const Hook = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Hook"
      style={{ backgroundColor: "#16191C", fontFamily: "Manrope", justifyContent: "center", padding: "0 100px" }}
    >
      <Interactive.Div
        name="Etichetta"
        style={{
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: 8,
          color: "#12A3A3",
          marginBottom: 48,
          opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        COMFORT SOSTENIBILE
      </Interactive.Div>
      <Interactive.Div
        name="Titolo 1"
        style={{
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 1.02,
          color: "#FFFFFF",
          opacity: interpolate(frame, [6, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [6, 28], ["0px 80px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Il comfort
      </Interactive.Div>
      <Interactive.Div
        name="Titolo 2"
        style={{
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 1.02,
          color: "#12A3A3",
          opacity: interpolate(frame, [14, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [14, 36], ["0px 80px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Premium,
      </Interactive.Div>
      <Interactive.Div
        name="Sottotitolo"
        style={{
          fontSize: 84,
          fontWeight: 600,
          lineHeight: 1.1,
          color: "#FFFFFF",
          marginTop: 24,
          opacity: interpolate(frame, [30, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [30, 52], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        scelto con cura.
      </Interactive.Div>
      <Interactive.Div
        name="Linea"
        style={{
          height: 10,
          borderRadius: 5,
          backgroundColor: "#12A3A3",
          marginTop: 64,
          width: interpolate(frame, [40, 75], [0, 360], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
    </AbsoluteFill>
  );
};
