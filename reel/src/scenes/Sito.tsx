import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Item } from "./Item";

const Icon: React.FC<{ d: string }> = ({ d }) => (
  <div style={{ width: 84, height: 84, borderRadius: 20, backgroundColor: "#12A3A3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </div>
);

const PIN = "M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
const EURO = "M18 6.5A7 7 0 1 0 18 17.5 M4 10h10 M4 14h10";
const LOCK = "M6 11h12v10H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11";
const BOX = "M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4 M12 11v10";

export const Sito = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      name="Sito"
      style={{ backgroundColor: "#16191C", fontFamily: "Manrope", justifyContent: "center", padding: "0 90px" }}
    >
      <Interactive.Div
        name="Etichetta"
        style={{
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: 8,
          color: "#12A3A3",
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        IL NUOVO SITO
      </Interactive.Div>
      <Interactive.Div
        name="Dominio"
        style={{
          fontSize: 150,
          fontWeight: 800,
          color: "#FFFFFF",
          marginTop: 8,
          marginBottom: 64,
          opacity: interpolate(frame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [4, 30], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
          transformOrigin: "left center",
        }}
      >
        airclant.it
      </Interactive.Div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <Sequence name="Catalogo" from={24} layout="none"><Item dark><Icon d={BOX} />Gamma e schede tecniche</Item></Sequence>
        <Sequence name="Punti vendita" from={36} layout="none"><Item dark><Icon d={PIN} />Trova il punto vendita più vicino</Item></Sequence>
        <Sequence name="Agevolazioni" from={48} layout="none"><Item dark><Icon d={EURO} />Scopri le agevolazioni fiscali</Item></Sequence>
        <Sequence name="Area riservata" from={60} layout="none"><Item dark><Icon d={LOCK} />Area riservata per i partner</Item></Sequence>
      </div>
    </AbsoluteFill>
  );
};
