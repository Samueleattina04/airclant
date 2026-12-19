import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Finale } from "./scenes/Finale";
import { Gamma } from "./scenes/Gamma";
import { Hook } from "./scenes/Hook";
import { Partner } from "./scenes/Partner";
import { Sito } from "./scenes/Sito";
import { Storia } from "./scenes/Storia";
import { Valori } from "./scenes/Valori";
import "./fonts";

export const Reel = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Hook" durationInFrames={90}>
      <Hook />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 12 })} />
    <TransitionSeries.Sequence name="Storia" durationInFrames={105}>
      <Storia />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 12 })} />
    <TransitionSeries.Sequence name="Gamma" durationInFrames={150}>
      <Gamma />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 12 })} />
    <TransitionSeries.Sequence name="Valori" durationInFrames={105}>
      <Valori />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 12 })} />
    <TransitionSeries.Sequence name="Sito" durationInFrames={150}>
      <Sito />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 12 })} />
    <TransitionSeries.Sequence name="Partner" durationInFrames={90}>
      <Partner />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 12 })} />
    <TransitionSeries.Sequence name="Finale" durationInFrames={105}>
      <Finale />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
