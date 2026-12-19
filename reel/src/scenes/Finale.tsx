import { AbsoluteFill, Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame } from "remotion";

export const Finale = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Finale"
      style={{ backgroundColor: "#16191C", fontFamily: "Manrope", justifyContent: "center", alignItems: "center", padding: "0 100px" }}
    >
      <Img
        name="Logo"
        src={staticFile("logo-bianco.svg")}
        style={{
          width: 760,
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [0, 30], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      />
      <Interactive.Div
        name="Claim"
        style={{
          fontSize: 52,
          fontWeight: 600,
          color: "#BFC6C8",
          textAlign: "center",
          textWrap: "balance",
          marginTop: 64,
          opacity: interpolate(frame, [18, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        Comfort Sostenibile, servizio Premium.
      </Interactive.Div>
      <Interactive.Div
        name="Sito"
        style={{
          marginTop: 96,
          padding: "30px 64px",
          borderRadius: 20,
          backgroundColor: "#12A3A3",
          color: "#FFFFFF",
          fontSize: 64,
          fontWeight: 800,
          opacity: interpolate(frame, [30, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [30, 50], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        airclant.it
      </Interactive.Div>
    </AbsoluteFill>
  );
};
