import rawTokens from "../../brand/tokens.json" with { type: "json" };

export type BrandTokens = typeof rawTokens;

export const brandTokens: BrandTokens = rawTokens;
export const assets = rawTokens.assets;
export const palette = rawTokens.colors.palette;
export const themes = rawTokens.colors.themes;
export const typography = rawTokens.typography;
export const grid = rawTokens.grid;
export const formats = rawTokens.formats;
export const motion = rawTokens.motion;
