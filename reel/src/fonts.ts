import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Manrope (font variabile, file locale in public/fonts) usato come fontFamily: "Manrope"
loadFont({
  family: "Manrope",
  url: staticFile("fonts/Manrope-latin.woff2"),
  weight: "200 800",
});
