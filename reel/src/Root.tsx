import { Composition, Folder } from "remotion";
import { Reel } from "./Reel";
import { Finale } from "./scenes/Finale";
import { Gamma } from "./scenes/Gamma";
import { Hook } from "./scenes/Hook";
import { Partner } from "./scenes/Partner";
import { Sito } from "./scenes/Sito";
import { Storia } from "./scenes/Storia";
import { Valori } from "./scenes/Valori";
import "./fonts";

// Reel verticale 9:16 per Instagram / Facebook / TikTok
// Durata: somma scene (795) - 6 transizioni da 12 frame (72) = 723 frame ≈ 24 s
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Scene">
        <Composition id="Hook" component={Hook} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Storia" component={Storia} width={1080} height={1920} fps={30} durationInFrames={105} />
        <Composition id="Gamma" component={Gamma} width={1080} height={1920} fps={30} durationInFrames={150} />
        <Composition id="Valori" component={Valori} width={1080} height={1920} fps={30} durationInFrames={105} />
        <Composition id="Sito" component={Sito} width={1080} height={1920} fps={30} durationInFrames={150} />
        <Composition id="Partner" component={Partner} width={1080} height={1920} fps={30} durationInFrames={90} />
        <Composition id="Finale" component={Finale} width={1080} height={1920} fps={30} durationInFrames={105} />
      </Folder>
      <Composition id="ReelAirclant" component={Reel} width={1080} height={1920} fps={30} durationInFrames={723} />
    </>
  );
};
