import React from "react";
import { Audio } from "@remotion/media";
import {
  ding,
  mouseClick,
  pageTurn,
  uiSwitch,
  whip,
  whoosh,
} from "@remotion/sfx";
import { Sequence, interpolate, staticFile, useVideoConfig } from "remotion";

export type SfxCueType =
  | "whoosh"
  | "whip"
  | "click"
  | "switch"
  | "pageTurn"
  | "ding";

export interface SfxCue {
  frame: number;
  type: SfxCueType;
  volume?: number;
  durationInFrames?: number;
}

const SFX_MAP: Record<SfxCueType, string> = {
  whoosh,
  whip,
  click: mouseClick,
  switch: uiSwitch,
  pageTurn,
  ding,
};

function resolveAudioSrc(src: string): string {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("/")
  ) {
    return src;
  }
  return staticFile(src);
}

export interface AudioTrackProps {
  voiceSrc?: string;
  voiceVolume?: number;
  musicSrc?: string;
  musicVolume?: number;
  musicFadeFrames?: number;
  sfxCues?: SfxCue[];
  sfxEnabled?: boolean;
}

export const AudioTrack: React.FC<AudioTrackProps> = ({
  voiceSrc,
  voiceVolume = 1,
  musicSrc,
  musicVolume,
  musicFadeFrames = 15,
  sfxCues = [],
  sfxEnabled = true,
}) => {
  const { durationInFrames } = useVideoConfig();
  const targetMusicVolume = musicVolume ?? (voiceSrc ? 0.12 : 0.25);

  return (
    <>
      {voiceSrc && (
        <Audio src={resolveAudioSrc(voiceSrc)} volume={voiceVolume} />
      )}

      {musicSrc && (
        <Audio
          src={resolveAudioSrc(musicSrc)}
          loop
          volume={(f) => {
            const fadeInEnd = Math.min(musicFadeFrames, durationInFrames / 2);
            const fadeOutStart = Math.max(
              fadeInEnd,
              durationInFrames - musicFadeFrames,
            );
            const fadeIn =
              fadeInEnd > 0
                ? interpolate(f, [0, fadeInEnd], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const fadeOut =
              fadeOutStart < durationInFrames
                ? interpolate(f, [fadeOutStart, durationInFrames], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            return targetMusicVolume * Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {sfxEnabled &&
        sfxCues.map((cue, idx) => (
          <Sequence
            key={`${cue.type}-${cue.frame}-${idx}`}
            from={Math.max(0, cue.frame)}
            durationInFrames={cue.durationInFrames ?? 30}
            layout="none"
          >
            <Audio src={SFX_MAP[cue.type]} volume={cue.volume ?? 0.35} />
          </Sequence>
        ))}
    </>
  );
};
