import React from "react";
import { themes } from "../tokens.ts";
import { FONTS } from "../fonts.ts";
import { BrandMonogram } from "./BrandMonogram.tsx";

export interface BrandWordmarkProps {
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  showTagline?: boolean;
  animated?: boolean;
}

const SIZE_MAP = {
  sm: { icon: 36, name: 22, tagline: 14, gap: 12 },
  md: { icon: 48, name: 30, tagline: 18, gap: 16 },
  lg: { icon: 64, name: 42, tagline: 22, gap: 20 },
} as const;

export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  theme = "light",
  size = "md",
  showName = true,
  showTagline = false,
  animated = false,
}) => {
  const activeTheme = themes[theme];
  const dims = SIZE_MAP[size];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: dims.gap,
        }}
      >
        <BrandMonogram height={dims.icon} theme={theme} animated={animated} />

        {showName && (
          <span
            style={{
              fontFamily: FONTS.pixelDisplay,
              fontWeight: 700,
              fontSize: dims.name,
              color: activeTheme.textPrimary,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            Build with Chus
          </span>
        )}
      </div>

      {showTagline && (
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: dims.tagline,
            fontWeight: 500,
            color: activeTheme.textSecondary,
          }}
        >
          Stay curious. Learn by building.
        </span>
      )}
    </div>
  );
};
