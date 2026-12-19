import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";

export const Storia = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Storia"
      style={{ backgroundColor: "#E4F3F2", fontFamily: "Manrope", justifyContent: "center", padding: "0 100px" }}
    >
      <Interactive.Div
        name="Intro"
        style={{
          fontSize: 64,
          fontWeight: 600,
          lineHeight: 1.2,
          color: "#16191C",
          opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [0, 22], ["0px 50px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Un'esperienza imprenditoriale pluridecennale nel Comfort Sostenibile.
      </Interactive.Div>
      <Interactive.Div
        name="Anno"
        style={{
          fontSize: 300,
          fontWeight: 800,
          lineHeight: 1,
          color: "#0E7C80",
          marginTop: 80,
          opacity: interpolate(frame, [18, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [18, 45], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
          transformOrigin: "left center",
        }}
      >
        2016
      </Interactive.Div>
      <Interactive.Div
        name="Descrizione anno"
        style={{
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.25,
          color: "#16191C",
          marginTop: 24,
          opacity: interpolate(frame, [34, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        il primo stabilimento con uffici tecnici specializzati.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
