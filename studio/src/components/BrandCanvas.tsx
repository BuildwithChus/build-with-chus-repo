import React from "react";
import { AbsoluteFill } from "remotion";
import { palette, themes } from "../tokens.ts";
import { FONTS } from "../fonts.ts";
import { PixelCorners } from "./PixelCorners.tsx";

export interface BrandCanvasProps {
  theme?: "light" | "dark";
  showDotGrid?: boolean;
  showPixelCorners?: boolean;
  cornerSize?: number;
  animatedCorners?: boolean;
  children: React.ReactNode;
}

export const BrandCanvas: React.FC<BrandCanvasProps> = ({
  theme = "light",
  showDotGrid = true,
  showPixelCorners = true,
  cornerSize = 24,
  animatedCorners = false,
  children,
}) => {
  const activeTheme = themes[theme];
  const dotColor =
    theme === "light" ? palette.subtleBorder : palette.slateCodeWindow;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: activeTheme.background,
        color: activeTheme.textPrimary,
        fontFamily: FONTS.sans,
        overflow: "hidden",
      }}
    >
      {showDotGrid && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${dotColor} 2px, transparent 2px)`,
            backgroundSize: "32px 32px",
            opacity: theme === "light" ? 0.85 : 0.45,
            pointerEvents: "none",
          }}
        />
      )}
      {showPixelCorners && (
        <PixelCorners size={cornerSize} animated={animatedCorners} />
      )}
      {children}
    </AbsoluteFill>
  );
};
