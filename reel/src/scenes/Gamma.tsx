import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Dot, Item } from "./Item";

export const Gamma = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Gamma"
      style={{ backgroundColor: "#F4F6F6", fontFamily: "Manrope", justifyContent: "center", padding: "0 90px" }}
    >
      <Interactive.Div
        name="Etichetta"
        style={{
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: 8,
          color: "#0E7C80",
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        PRODOTTI
      </Interactive.Div>
      <Interactive.Div
        name="Titolo"
        style={{
          fontSize: 100,
          fontWeight: 800,
          color: "#16191C",
          marginTop: 12,
          marginBottom: 56,
          opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [0, 22], ["0px 50px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        La nostra gamma
      </Interactive.Div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Sequence name="Climatizzatori" from={14} layout="none"><Item><Dot />Climatizzatori</Item></Sequence>
        <Sequence name="Caldaie" from={22} layout="none"><Item><Dot />Caldaie a metano / GPL</Item></Sequence>
        <Sequence name="PdC aria-acqua" from={30} layout="none"><Item><Dot />Pompe di calore aria-acqua</Item></Sequence>
        <Sequence name="PdC ACS" from={38} layout="none"><Item><Dot />Pompe di calore per ACS</Item></Sequence>
        <Sequence name="Solare" from={46} layout="none"><Item><Dot />Solare termico</Item></Sequence>
        <Sequence name="Biomassa" from={54} layout="none"><Item><Dot />Caldaie a biomassa</Item></Sequence>
        <Sequence name="Ventilconvettori" from={62} layout="none"><Item><Dot />Ventilconvettori</Item></Sequence>
        <Sequence name="VMC" from={70} layout="none"><Item><Dot />VMC</Item></Sequence>
      </div>
    </AbsoluteFill>
  );
};
