import React from "react";
import { grid, palette, themes } from "../tokens.ts";
import { FONTS } from "../fonts.ts";

export interface PixelNotEqualProps {
  size?: number;
  color?: string;
}

export const PixelNotEqual: React.FC<PixelNotEqualProps> = ({
  size = 56,
  color = palette.sparkCyan,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 10 10"
    fill="none"
    shapeRendering="crispEdges"
    style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
  >
    {/* Top horizontal pixel bar */}
    <rect x="1" y="2" width="8" height="2" fill={color} />
    {/* Bottom horizontal pixel bar */}
    <rect x="1" y="6" width="8" height="2" fill={color} />
    {/* Stepped diagonal pixel slash */}
    <rect x="6" y="0" width="2" height="2" fill={color} />
    <rect x="4" y="4" width="2" height="2" fill={color} />
    <rect x="2" y="8" width="2" height="2" fill={color} />
  </svg>
);

export interface TinyCitySkylineProps {
  width?: number;
  height?: number;
  crooked?: boolean;
  crookedProgress?: number;
  theme?: "light" | "dark";
}

export const TinyCitySkyline: React.FC<TinyCitySkylineProps> = ({
  width = 460,
  height = 170,
  crooked = false,
  crookedProgress,
  theme = "dark",
}) => {
  const effectiveCrooked = Math.max(
    0,
    Math.min(1, crookedProgress ?? (crooked ? 1 : 0)),
  );
  const isTilted = effectiveCrooked > 0.05;
  const tiltDeg = Number((8 * effectiveCrooked).toFixed(2));
  const groundColor =
    theme === "dark" ? palette.softLavender : palette.primaryInk;
  const windowLit = palette.sparkCyan;
  const windowSoft =
    theme === "dark" ? palette.creamCanvas : palette.lavenderSurface;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 170"
      fill="none"
      shapeRendering="crispEdges"
    >
      {/* Blueprint grid base line */}
      <rect x="12" y="148" width="436" height="6" fill={groundColor} />
      <rect x="28" y="158" width="404" height="3" fill={palette.electricIndigo} />

      {/* Left low-rise building */}
      <rect
        x="36"
        y="76"
        width="68"
        height="72"
        fill={palette.slateCodeWindow}
        stroke={palette.primaryInk}
        strokeWidth="3"
      />
      <rect x="48" y="90" width="12" height="12" fill={windowLit} />
      <rect x="76" y="90" width="12" height="12" fill={windowSoft} />
      <rect x="48" y="114" width="12" height="12" fill={windowSoft} />
      <rect x="76" y="114" width="12" height="12" fill={windowLit} />

      {/* Mid-left indigo tower */}
      <rect
        x="116"
        y="46"
        width="76"
        height="102"
        fill={palette.electricIndigo}
        stroke={palette.primaryInk}
        strokeWidth="3"
      />
      <rect x="138" y="34" width="32" height="12" fill={palette.hoodieViolet} />
      <rect x="130" y="62" width="14" height="14" fill={windowLit} />
      <rect x="164" y="62" width="14" height="14" fill={windowSoft} />
      <rect x="130" y="88" width="14" height="14" fill={windowSoft} />
      <rect x="164" y="88" width="14" height="14" fill={windowLit} />
      <rect x="130" y="114" width="14" height="14" fill={windowLit} />
      <rect x="164" y="114" width="14" height="14" fill={windowSoft} />

      {/* Center hero building (tilts & shows warning spark when crooked) */}
      <g
        transform={
          isTilted
            ? `translate(245 148) rotate(${tiltDeg}) translate(-245 -148)`
            : undefined
        }
      >
        <rect
          x="206"
          y="24"
          width="84"
          height="124"
          fill={effectiveCrooked > 0.35 ? palette.slateCodeWindow : palette.hoodieViolet}
          stroke={effectiveCrooked > 0.35 ? palette.sparkCyan : palette.primaryInk}
          strokeWidth="3"
        />
        <rect x="242" y="8" width="12" height="16" fill={palette.sparkCyan} />
        <rect x="222" y="42" width="16" height="14" fill={windowSoft} />
        <rect x="258" y="42" width="16" height="14" fill={windowLit} />
        <rect x="222" y="70" width="16" height="14" fill={windowLit} />
        <rect x="258" y="70" width="16" height="14" fill={windowSoft} />
        <rect x="222" y="98" width="16" height="14" fill={windowSoft} />
        <rect x="258" y="98" width="16" height="14" fill={windowLit} />
        {effectiveCrooked > 0.35 && (
          <path
            d="M214 58 L234 72 L222 84 L244 98"
            stroke={palette.sparkCyan}
            strokeWidth="4"
            opacity={Math.min(1, (effectiveCrooked - 0.35) / 0.4)}
            fill="none"
          />
        )}
      </g>

      {/* Right modular block */}
      <rect
        x="304"
        y="62"
        width="64"
        height="86"
        fill={palette.slateCodeWindow}
        stroke={palette.primaryInk}
        strokeWidth="3"
      />
      <rect x="318" y="78" width="12" height="12" fill={windowLit} />
      <rect x="342" y="78" width="12" height="12" fill={windowSoft} />
      <rect x="318" y="102" width="12" height="12" fill={windowSoft} />
      <rect x="342" y="102" width="12" height="12" fill={windowLit} />

      {/* Far-right pixel block + crane mast */}
      <rect
        x="380"
        y="92"
        width="48"
        height="56"
        fill={palette.electricIndigo}
        stroke={palette.primaryInk}
        strokeWidth="3"
      />
      <rect x="392" y="106" width="10" height="10" fill={windowLit} />
      <rect x="408" y="106" width="10" height="10" fill={windowSoft} />
      <rect x="400" y="52" width="6" height="40" fill={groundColor} />
      <rect x="372" y="52" width="42" height="6" fill={palette.sparkCyan} />
    </svg>
  );
};

export interface PlanningBoardFrameProps {
  title: string;
  percent: number;
  theme?: "light" | "dark";
  alertLabel?: string;
  tokenCounter?: string;
  width?: number | string;
  children?: React.ReactNode;
}

export const PlanningBoardFrame: React.FC<PlanningBoardFrameProps> = ({
  title,
  percent,
  theme = "light",
  alertLabel,
  tokenCounter,
  width = "100%",
  children,
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const isNearFull = clamped >= 88;
  const active = themes[theme];

  return (
    <div
      style={{
        width,
        backgroundColor:
          theme === "light" ? palette.lavenderSurface : palette.slateCodeWindow,
        border: `${grid.strokeWidth.highlight}px solid ${
          isNearFull ? palette.sparkCyan : palette.primaryInk
        }`,
        borderRadius: grid.borderRadius.codeWindow,
        boxShadow: `0 10px 0 ${palette.primaryInk}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header strip */}
      <div
        style={{
          backgroundColor: palette.primaryInk,
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 12,
              height: 12,
              backgroundColor: isNearFull
                ? palette.sparkCyan
                : palette.electricIndigo,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: palette.creamCanvas,
              letterSpacing: "0.02em",
            }}
          >
            {title}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {tokenCounter && (
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: palette.softLavender,
              }}
            >
              {tokenCounter}
            </span>
          )}
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              padding: "4px 12px",
              borderRadius: grid.borderRadius.pill,
              backgroundColor: isNearFull
                ? palette.sparkCyan
                : palette.electricIndigo,
              color: isNearFull ? palette.primaryInk : palette.creamCanvas,
            }}
          >
            {alertLabel ?? `${Math.round(clamped)}%`}
          </span>
        </div>
      </div>

      {/* Capacity meter bar */}
      <div
        style={{
          height: 14,
          width: "100%",
          backgroundColor: active.border,
          position: "relative",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${clamped}%`,
            backgroundColor: isNearFull
              ? palette.sparkCyan
              : palette.electricIndigo,
          }}
        />
      </div>

      {/* Inner planning surface */}
      <div
        style={{
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export interface PixelAppWindowProps {
  width?: number;
  height?: number;
  brokenProgress?: number;
  theme?: "dark" | "light";
  title?: string;
  showBrokenStamp?: boolean;
}

export const PixelAppWindow: React.FC<PixelAppWindowProps> = ({
  width = 460,
  height = 190,
  brokenProgress = 0,
  theme = "dark",
  title = "YOUR APP",
  showBrokenStamp = true,
}) => {
  const clipId = `pixel-app-clip-${React.useId().replace(/:/g, "")}`;
  const clamped = Math.max(0, Math.min(1, brokenProgress));
  const isBroken = clamped > 0.35;
  const crackOpacity = isBroken ? Math.min(1, (clamped - 0.35) / 0.4) : 0;

  const outerBorder = isBroken
    ? palette.sparkCyan
    : theme === "dark"
      ? palette.electricIndigo
      : palette.primaryInk;

  const heroRot = Number((4 * clamped).toFixed(2));
  const heroDropY = Number((4 * clamped).toFixed(1));
  const cardShiftX = Number((4 * clamped).toFixed(1));
  const cardRot = Number((-3.5 * clamped).toFixed(2));
  const contentOpacity = isBroken ? Number((1 - crackOpacity * 0.65).toFixed(2)) : 1;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 190"
      fill="none"
      shapeRendering="crispEdges"
      style={{
        filter:
          theme === "light"
            ? `drop-shadow(0 8px 0 ${palette.primaryInk})`
            : undefined,
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="6" y="6" width="448" height="178" rx="10" />
        </clipPath>
      </defs>

      {/* Outer App Window Frame */}
      <rect
        x="4"
        y="4"
        width="452"
        height="182"
        rx="12"
        fill={palette.slateCodeWindow}
        stroke={outerBorder}
        strokeWidth="4"
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Title Bar */}
        <rect x="6" y="6" width="448" height="40" fill={palette.primaryInk} />
        <rect x="6" y="44" width="448" height="2" fill={outerBorder} />

        {/* 3 crisp pixel window dots */}
        <rect x="20" y="21" width="10" height="10" fill={palette.electricIndigo} />
        <rect x="36" y="21" width="10" height="10" fill={palette.hoodieViolet} />
        <rect x="52" y="21" width="10" height="10" fill={palette.softLavender} />

        {/* Window title */}
        <text
          x="74"
          y="31"
          fill={palette.creamCanvas}
          fontFamily={FONTS.mono}
          fontSize="16"
          fontWeight="700"
          letterSpacing="0.06em"
          shapeRendering="geometricPrecision"
        >
          {title}
        </text>

        {/* Right-side status pill: OK -> ERROR */}
        <rect
          x="362"
          y="14"
          width="82"
          height="24"
          rx="12"
          fill={isBroken ? palette.sparkCyan : palette.electricIndigo}
          shapeRendering="geometricPrecision"
        />
        <text
          x="403"
          y="31"
          textAnchor="middle"
          fill={isBroken ? palette.primaryInk : palette.creamCanvas}
          fontFamily={FONTS.mono}
          fontSize={isBroken ? "13" : "14"}
          fontWeight="700"
          shapeRendering="geometricPrecision"
        >
          {isBroken ? "ERROR" : "OK"}
        </text>

        {/* Interior Viewport (dims smoothly when broken) */}
        <g opacity={contentOpacity}>
          {/* Left Sidebar Rail */}
          <rect x="18" y="56" width="92" height="116" rx="6" fill={palette.primaryInk} />
          <rect x="30" y="70" width="68" height="10" fill={palette.electricIndigo} />
          <rect x="30" y="92" width="54" height="8" fill={palette.mutedInk} />
          <rect x="30" y="110" width="60" height="8" fill={palette.mutedInk} />
          <rect x="30" y="128" width="46" height="8" fill={palette.mutedInk} />

          {/* Top-Right Hero Card */}
          <g
            transform={
              clamped > 0.02
                ? `translate(283 84) rotate(${heroRot}) translate(-283 -84) translate(0 ${heroDropY})`
                : undefined
            }
          >
            <rect
              x="126"
              y="56"
              width="314"
              height="56"
              rx="6"
              fill={palette.electricIndigo}
              stroke={isBroken ? palette.sparkCyan : palette.primaryInk}
              strokeWidth="3"
            />
            <rect x="144" y="71" width="124" height="10" fill={palette.creamCanvas} />
            <rect x="144" y="89" width="84" height="8" fill={palette.softLavender} />
            {/* Cream CTA pill (keeps sparkCyan reserved for broken alerts) */}
            <rect x="352" y="72" width="70" height="24" rx="4" fill={palette.creamCanvas} />
          </g>

          {/* Bottom-Right 2-Card Row */}
          <rect
            x="126"
            y="124"
            width="148"
            height="48"
            rx="6"
            fill={palette.hoodieViolet}
            stroke={palette.primaryInk}
            strokeWidth="3"
          />
          <rect x="140" y="138" width="78" height="8" fill={palette.creamCanvas} />
          <rect x="140" y="152" width="52" height="6" fill={palette.lavenderSurface} />

          <g
            transform={
              clamped > 0.02
                ? `translate(365 148) rotate(${cardRot}) translate(-365 -148) translate(${cardShiftX} 0)`
                : undefined
            }
          >
            <rect
              x="290"
              y="124"
              width="150"
              height="48"
              rx="6"
              fill={palette.lavenderSurface}
              stroke={isBroken ? palette.sparkCyan : palette.primaryInk}
              strokeWidth="3"
            />
            <rect x="304" y="138" width="82" height="8" fill={palette.primaryInk} />
            <rect x="304" y="152" width="58" height="6" fill={palette.mutedInk} />
          </g>
        </g>

        {/* Centered Unmistakable Broken Stamp */}
        {showBrokenStamp && isBroken && (
          <g opacity={crackOpacity} shapeRendering="geometricPrecision">
            <rect
              x="138"
              y="91"
              width="184"
              height="52"
              rx="10"
              fill={palette.electricIndigo}
            />
            <rect
              x="138"
              y="86"
              width="184"
              height="52"
              rx="10"
              fill={palette.primaryInk}
              stroke={palette.sparkCyan}
              strokeWidth="3.5"
            />
            <path
              d="M158 104 L174 120 M174 104 L158 120"
              stroke={palette.sparkCyan}
              strokeWidth="4"
              strokeLinecap="square"
            />
            <text
              x="188"
              y="119"
              fill={palette.creamCanvas}
              fontFamily={FONTS.mono}
              fontSize="22"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              BROKEN
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

export interface MiniOverloadedWhiteboardProps {
  width?: number;
  height?: number;
}

export const MiniOverloadedWhiteboard: React.FC<MiniOverloadedWhiteboardProps> = ({
  width = 340,
  height = 116,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 340 116"
      fill="none"
      shapeRendering="crispEdges"
    >
      {/* Whiteboard frame */}
      <rect
        x="8"
        y="6"
        width="268"
        height="104"
        rx="8"
        fill={palette.lavenderSurface}
        stroke={palette.sparkCyan}
        strokeWidth="3"
      />
      {/* Top bar + 100% cyan meter */}
      <rect x="10" y="8" width="264" height="22" fill={palette.primaryInk} />
      <rect x="20" y="15" width="74" height="8" fill={palette.creamCanvas} />
      <rect x="10" y="30" width="264" height="6" fill={palette.sparkCyan} />

      {/* Dimmed top strip (Rules buried) */}
      <rect
        x="20"
        y="44"
        width="244"
        height="16"
        rx="3"
        fill={palette.creamCanvas}
        stroke={palette.electricIndigo}
        strokeWidth="2"
        opacity="0.4"
      />

      {/* Packed middle strip */}
      <rect
        x="20"
        y="66"
        width="244"
        height="16"
        rx="3"
        fill={palette.hoodieViolet}
        stroke={palette.primaryInk}
        strokeWidth="2"
      />

      {/* Packed bottom strip */}
      <rect
        x="20"
        y="88"
        width="244"
        height="16"
        rx="3"
        fill={palette.electricIndigo}
        stroke={palette.primaryInk}
        strokeWidth="2"
      />

      {/* Tilted overflow block spilling off the right edge */}
      <g transform="translate(278 66) rotate(14) translate(-278 -66)">
        <rect
          x="234"
          y="54"
          width="94"
          height="24"
          rx="4"
          fill={palette.primaryInk}
          stroke={palette.sparkCyan}
          strokeWidth="3"
        />
        <rect x="246" y="62" width="52" height="8" fill={palette.sparkCyan} />
      </g>
    </svg>
  );
};

export type PixelIconType =
  | "vault"
  | "pin"
  | "file"
  | "chat"
  | "warning"
  | "summary";

export interface PixelIconProps {
  type: PixelIconType;
  size?: number;
  color?: string;
  accentColor?: string;
}

export const PixelIcon: React.FC<PixelIconProps> = ({
  type,
  size = 44,
  color = palette.primaryInk,
  accentColor = palette.sparkCyan,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      style={{ flexShrink: 0 }}
    >
      {type === "vault" && (
        <>
          <rect x="2" y="2" width="12" height="12" fill={palette.slateCodeWindow} />
          <rect x="3" y="3" width="10" height="10" fill={palette.lavenderSurface} />
          <rect x="2" y="2" width="12" height="2" fill={color} />
          <rect x="2" y="12" width="12" height="2" fill={color} />
          <rect x="2" y="2" width="2" height="12" fill={color} />
          <rect x="12" y="2" width="2" height="12" fill={color} />
          {/* Vault dial */}
          <rect x="6" y="6" width="4" height="4" fill={palette.electricIndigo} />
          <rect x="7" y="7" width="2" height="2" fill={accentColor} />
          <rect x="10" y="7" width="2" height="2" fill={color} />
        </>
      )}

      {type === "pin" && (
        <>
          <rect x="5" y="2" width="6" height="3" fill={color} />
          <rect x="6" y="5" width="4" height="3" fill={color} />
          <rect x="4" y="8" width="8" height="2" fill={accentColor} />
          <rect x="7" y="10" width="2" height="4" fill={color} />
        </>
      )}

      {type === "file" && (
        <>
          <rect x="3" y="2" width="7" height="12" fill={color} />
          <rect x="10" y="5" width="3" height="9" fill={color} />
          <rect x="10" y="2" width="3" height="3" fill={accentColor} />
          <rect x="5" y="6" width="6" height="2" fill={palette.creamCanvas} />
          <rect x="5" y="9" width="4" height="2" fill={palette.creamCanvas} />
        </>
      )}

      {type === "chat" && (
        <>
          <rect x="2" y="3" width="12" height="8" fill={color} />
          <rect x="4" y="11" width="3" height="2" fill={color} />
          <rect x="4" y="13" width="2" height="1" fill={color} />
          <rect x="4" y="6" width="2" height="2" fill={accentColor} />
          <rect x="7" y="6" width="2" height="2" fill={accentColor} />
          <rect x="10" y="6" width="2" height="2" fill={accentColor} />
        </>
      )}

      {type === "warning" && (
        <>
          <rect x="7" y="2" width="2" height="2" fill={accentColor} />
          <rect x="5" y="4" width="6" height="2" fill={accentColor} />
          <rect x="4" y="6" width="8" height="3" fill={accentColor} />
          <rect x="2" y="9" width="12" height="4" fill={accentColor} />
          <rect x="7" y="5" width="2" height="4" fill={palette.primaryInk} />
          <rect x="7" y="10" width="2" height="2" fill={palette.primaryInk} />
        </>
      )}

      {type === "summary" && (
        <>
          <rect x="3" y="2" width="10" height="12" fill={color} />
          <rect x="5" y="4" width="6" height="2" fill={accentColor} />
          <rect x="5" y="8" width="6" height="1.5" fill={palette.creamCanvas} />
          <rect x="5" y="10.5" width="4" height="1.5" fill={palette.creamCanvas} />
        </>
      )}
    </svg>
  );
};

export interface WhiteboardFrameProps {
  title: string;
  percent: number;
  isFull?: boolean;
  bracketProgress?: number;
  wiperProgress?: number;
  overflowVisible?: boolean;
  height?: number;
  children?: React.ReactNode;
}

export const WhiteboardFrame: React.FC<WhiteboardFrameProps> = ({
  title,
  percent,
  isFull = false,
  bracketProgress = 0,
  wiperProgress = 0,
  overflowVisible = false,
  height = 480,
  children,
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const fullAlert = isFull || clamped >= 98;
  const showWiper = wiperProgress > 0.02 && wiperProgress < 0.98;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
      }}
    >
      {/* Optional animated corner caliper brackets signaling fixed walls */}
      {bracketProgress > 0.05 && (
        <>
          <div
            style={{
              position: "absolute",
              left: -14,
              top: -14,
              width: 34,
              height: 34,
              borderTop: `6px solid ${palette.sparkCyan}`,
              borderLeft: `6px solid ${palette.sparkCyan}`,
              opacity: bracketProgress,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -14,
              top: -14,
              width: 34,
              height: 34,
              borderTop: `6px solid ${palette.sparkCyan}`,
              borderRight: `6px solid ${palette.sparkCyan}`,
              opacity: bracketProgress,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: -14,
              bottom: -24,
              width: 34,
              height: 34,
              borderBottom: `6px solid ${palette.sparkCyan}`,
              borderLeft: `6px solid ${palette.sparkCyan}`,
              opacity: bracketProgress,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -14,
              bottom: -24,
              width: 34,
              height: 34,
              borderBottom: `6px solid ${palette.sparkCyan}`,
              borderRight: `6px solid ${palette.sparkCyan}`,
              opacity: bracketProgress,
              pointerEvents: "none",
            }}
          />
        </>
      )}

      <div
        style={{
          width: "100%",
          backgroundColor: palette.lavenderSurface,
          border: `${grid.strokeWidth.highlight}px solid ${
            fullAlert ? palette.sparkCyan : palette.primaryInk
          }`,
          borderRadius: grid.borderRadius.codeWindow,
          boxShadow: `0 10px 0 ${palette.primaryInk}`,
          overflow: overflowVisible ? "visible" : "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Clean whiteboard header strip */}
        <div
          style={{
            backgroundColor: palette.primaryInk,
            padding: "14px 22px",
            borderTopLeftRadius: grid.borderRadius.codeWindow - 4,
            borderTopRightRadius: grid.borderRadius.codeWindow - 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: palette.creamCanvas,
              letterSpacing: "0.04em",
            }}
          >
            {title}
          </span>

          {fullAlert && (
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                padding: "4px 16px",
                borderRadius: grid.borderRadius.pill,
                backgroundColor: palette.sparkCyan,
                color: palette.primaryInk,
              }}
            >
              FULL
            </span>
          )}
        </div>

        {/* Thin capacity meter bar */}
        <div
          style={{
            height: 12,
            width: "100%",
            backgroundColor: palette.subtleBorder,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${clamped}%`,
              backgroundColor: fullAlert
                ? palette.sparkCyan
                : palette.electricIndigo,
            }}
          />
        </div>

        {/* Fixed-height whiteboard surface */}
        <div
          style={{
            position: "relative",
            height,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            backgroundImage: `radial-gradient(${palette.subtleBorder} 2px, transparent 2px)`,
            backgroundSize: "24px 24px",
            borderBottomLeftRadius: grid.borderRadius.codeWindow - 4,
            borderBottomRightRadius: grid.borderRadius.codeWindow - 4,
            overflow: overflowVisible ? "visible" : "hidden",
          }}
        >
          {children}

          {showWiper && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${wiperProgress * 100}%`,
                width: 10,
                backgroundColor: palette.sparkCyan,
                boxShadow: `0 0 24px ${palette.sparkCyan}`,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export interface WhiteboardBlockProps {
  label: string;
  icon: PixelIconType;
  variant: "rules" | "files" | "chat" | "noise" | "summary";
  height?: number;
  opacity?: number;
  transform?: string;
}

export const WhiteboardBlock: React.FC<WhiteboardBlockProps> = ({
  label,
  icon,
  variant,
  height = 96,
  opacity = 1,
  transform,
}) => {
  const stylesByVariant = {
    rules: {
      bg: palette.creamCanvas,
      border: palette.electricIndigo,
      text: palette.primaryInk,
      iconColor: palette.electricIndigo,
      iconAccent: palette.sparkCyan,
    },
    files: {
      bg: palette.hoodieViolet,
      border: palette.primaryInk,
      text: palette.creamCanvas,
      iconColor: palette.primaryInk,
      iconAccent: palette.sparkCyan,
    },
    chat: {
      bg: palette.electricIndigo,
      border: palette.primaryInk,
      text: palette.creamCanvas,
      iconColor: palette.creamCanvas,
      iconAccent: palette.sparkCyan,
    },
    noise: {
      bg: palette.slateCodeWindow,
      border: palette.sparkCyan,
      text: palette.creamCanvas,
      iconColor: palette.sparkCyan,
      iconAccent: palette.sparkCyan,
    },
    summary: {
      bg: palette.creamCanvas,
      border: palette.electricIndigo,
      text: palette.primaryInk,
      iconColor: palette.electricIndigo,
      iconAccent: palette.sparkCyan,
    },
  }[variant];

  return (
    <div
      style={{
        width: "100%",
        height,
        backgroundColor: stylesByVariant.bg,
        border: `${grid.strokeWidth.diagram}px solid ${stylesByVariant.border}`,
        borderRadius: grid.borderRadius.card,
        padding: "0 26px",
        display: "flex",
        alignItems: "center",
        gap: 20,
        boxShadow: `0 6px 0 ${palette.primaryInk}`,
        opacity,
        transform,
        flexShrink: 0,
      }}
    >
      <PixelIcon
        type={icon}
        size={44}
        color={stylesByVariant.iconColor}
        accentColor={stylesByVariant.iconAccent}
      />
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: 36,
          fontWeight: 700,
          color: stylesByVariant.text,
          letterSpacing: "-0.01em",
        }}
      >
        {label}
      </span>
    </div>
  );
};
