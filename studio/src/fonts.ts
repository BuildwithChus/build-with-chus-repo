import { loadFont as loadSilkscreen } from "@remotion/google-fonts/Silkscreen";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const silkscreen = loadSilkscreen("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  pixelDisplay: silkscreen.fontFamily,
  sans: inter.fontFamily,
  mono: jetBrainsMono.fontFamily,
} as const;

export const waitForAllFonts = async () => {
  await Promise.all([
    silkscreen.waitUntilDone(),
    inter.waitUntilDone(),
    jetBrainsMono.waitUntilDone(),
  ]);
};
