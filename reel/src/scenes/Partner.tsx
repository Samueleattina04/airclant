import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";

export const Partner = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Partner"
      style={{ backgroundColor: "#0E7C80", fontFamily: "Manrope", justifyContent: "center", padding: "0 100px" }}
    >
      <Interactive.Div
        name="Titolo"
        style={{
          fontSize: 120,
          fontWeight: 800,
          lineHeight: 1.05,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [0, 24], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Vuoi crescere con noi?
      </Interactive.Div>
      <Interactive.Div
        name="Profili"
        style={{
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.4,
          color: "#E4F3F2",
          marginTop: 48,
          opacity: interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        Punti vendita, centri assistenza e agenzie di commercio: stiamo costruendo una rete capillare sul territorio.
      </Interactive.Div>
      <Interactive.Div
        name="Bottone"
        style={{
          alignSelf: "flex-start",
          marginTop: 72,
          padding: "30px 56px",
          borderRadius: 20,
          backgroundColor: "#FFFFFF",
          color: "#16191C",
          fontSize: 52,
          fontWeight: 800,
          opacity: interpolate(frame, [32, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [32, 52], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        Diventa partner
      </Interactive.Div>
    </AbsoluteFill>
  );
};
