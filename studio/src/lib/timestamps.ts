export interface WordTimestamp {
  word: string;
  startSec: number;
  endSec: number;
}

export interface WhisperWordInput {
  word?: string;
  text?: string;
  start?: number;
  end?: number;
  startSec?: number;
  endSec?: number;
}

export interface WhisperCppToken {
  text: string;
  offsets?: {
    from: number;
    to: number;
  };
}

export interface WhisperCppSegment {
  text?: string;
  offsets?: {
    from: number;
    to: number;
  };
  tokens?: WhisperCppToken[];
}

export interface WhisperInput {
  words?: WhisperWordInput[];
  segments?: Array<{
    words?: WhisperWordInput[];
  }>;
  transcription?: WhisperCppSegment[];
}

export interface ElevenLabsAlignmentInput {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

export interface AudioTimestampFile {
  durationSec: number;
  source: "whisper-cli" | "elevenlabs" | "whisper" | "manual";
  audioFile?: string;
  words: WordTimestamp[];
}

export function secToFrame(sec: number, fps: number): number {
  return Math.round(sec * fps);
}

export function frameToSec(frame: number, fps: number): number {
  return frame / fps;
}

const SPECIAL_WHISPER_TOKEN_RE = /^\[.*\]$/;

function normalizeWhisperCppTranscription(
  transcription: WhisperCppSegment[],
): WordTimestamp[] {
  const result: WordTimestamp[] = [];

  for (const segment of transcription) {
    const trimmedText = (segment.text ?? "").trim();
    if (!trimmedText || SPECIAL_WHISPER_TOKEN_RE.test(trimmedText)) {
      continue;
    }

    const hasMultiWordText = /\s/.test(trimmedText);
    const validTokens = (segment.tokens ?? []).filter((t) => {
      const tt = t.text.trim();
      return tt.length > 0 && !SPECIAL_WHISPER_TOKEN_RE.test(tt) && t.offsets;
    });

    if (hasMultiWordText && validTokens.length > 0) {
      let currentWord = "";
      let currentStartMs: number | null = null;
      let currentEndMs = 0;

      const flushTokenWord = () => {
        const w = currentWord.trim();
        if (w && currentStartMs !== null) {
          const startSec = currentStartMs / 1000;
          const endSec = Math.max(startSec, currentEndMs / 1000);
          result.push({ word: w, startSec, endSec });
        }
        currentWord = "";
        currentStartMs = null;
        currentEndMs = 0;
      };

      for (const token of validTokens) {
        const raw = token.text;
        const fromMs = token.offsets!.from;
        const toMs = token.offsets!.to;
        const startsNewWord = /^\s/.test(raw) && currentWord.length > 0;

        if (startsNewWord) {
          flushTokenWord();
        }
        if (currentStartMs === null) {
          currentStartMs = fromMs;
        }
        currentWord += raw.trimStart();
        currentEndMs = Math.max(currentEndMs, toMs);
      }
      flushTokenWord();
      continue;
    }

    if (segment.offsets) {
      const startSec = segment.offsets.from / 1000;
      const endSec = Math.max(startSec, segment.offsets.to / 1000);
      result.push({
        word: trimmedText,
        startSec,
        endSec,
      });
    }
  }

  return result;
}

export function normalizeWhisperTimestamps(input: WhisperInput): WordTimestamp[] {
  if (input.transcription && input.transcription.length > 0) {
    return normalizeWhisperCppTranscription(input.transcription);
  }

  const rawWords: WhisperWordInput[] = input.words
    ? input.words
    : (input.segments ?? []).flatMap((seg) => seg.words ?? []);

  const result: WordTimestamp[] = [];
  for (const item of rawWords) {
    const word = (item.word ?? item.text ?? "").trim();
    if (!word) continue;
    const startSec = item.startSec ?? item.start ?? 0;
    const endSec = item.endSec ?? item.end ?? startSec;
    result.push({
      word,
      startSec,
      endSec: Math.max(startSec, endSec),
    });
  }
  return result;
}

export function getDurationInFramesFromTimestamps(
  words: WordTimestamp[],
  fps: number,
  opts?: {
    durationSec?: number;
    padSec?: number;
    minFrames?: number;
  },
): number {
  const minFrames = opts?.minFrames ?? 1;
  if (opts?.durationSec !== undefined && opts.durationSec > 0) {
    const totalSec = opts.durationSec + (opts.padSec ?? 0);
    return Math.max(minFrames, Math.ceil(totalSec * fps));
  }
  if (words.length === 0) {
    return minFrames;
  }
  const lastEndSec = Math.max(...words.map((w) => w.endSec));
  const totalSec = lastEndSec + (opts?.padSec ?? 0.35);
  return Math.max(minFrames, Math.ceil(totalSec * fps));
}

export function normalizeElevenLabsAlignment(
  alignment: ElevenLabsAlignmentInput,
): WordTimestamp[] {
  const {
    characters,
    character_start_times_seconds: starts,
    character_end_times_seconds: ends,
  } = alignment;

  const len = Math.min(characters.length, starts.length, ends.length);
  const words: WordTimestamp[] = [];

  let currentWord = "";
  let wordStart: number | null = null;
  let wordEnd = 0;

  const flush = () => {
    const trimmed = currentWord.trim();
    if (trimmed && wordStart !== null) {
      words.push({
        word: trimmed,
        startSec: wordStart,
        endSec: Math.max(wordStart, wordEnd),
      });
    }
    currentWord = "";
    wordStart = null;
    wordEnd = 0;
  };

  for (let i = 0; i < len; i += 1) {
    const ch = characters[i];
    if (/^\s$/.test(ch)) {
      flush();
      continue;
    }
    if (ch === "—" || ch === "–") {
      if (wordStart === null) {
        wordStart = starts[i];
      }
      currentWord += ch;
      wordEnd = Math.max(wordEnd, ends[i]);
      flush();
      continue;
    }
    if (wordStart === null) {
      wordStart = starts[i];
    }
    currentWord += ch;
    wordEnd = ends[i];
  }
  flush();

  return words;
}

export function splitEmDashWords(words: WordTimestamp[]): WordTimestamp[] {
  const result: WordTimestamp[] = [];

  for (const w of words) {
    const match = w.word.match(/^(.+?[—–])(.+)$/);
    if (!match) {
      result.push(w);
      continue;
    }

    const left = match[1];
    const right = match[2];
    const leftWeight = Math.max(1, left.replace(/[—–]/g, "").length);
    const rightWeight = Math.max(1, right.length);
    const totalWeight = leftWeight + rightWeight;
    const totalDuration = Math.max(0, w.endSec - w.startSec);
    const splitSec = Number(
      (w.startSec + (totalDuration * leftWeight) / totalWeight).toFixed(3),
    );

    result.push({
      word: left,
      startSec: w.startSec,
      endSec: splitSec,
    });
    result.push({
      word: right,
      startSec: splitSec,
      endSec: Math.max(splitSec, w.endSec),
    });
  }

  return result;
}

export function getActiveWordIndex(words: WordTimestamp[], timeSec: number): number {
  for (let i = 0; i < words.length; i += 1) {
    const w = words[i];
    if (timeSec >= w.startSec && timeSec <= w.endSec) {
      return i;
    }
  }
  // If between words, return the latest started word if still close, otherwise -1
  let lastStarted = -1;
  for (let i = 0; i < words.length; i += 1) {
    if (timeSec >= words[i].startSec) {
      lastStarted = i;
    } else {
      break;
    }
  }
  if (lastStarted >= 0 && lastStarted < words.length - 1) {
    const next = words[lastStarted + 1];
    if (timeSec < next.startSec && timeSec - words[lastStarted].endSec <= 0.35) {
      return lastStarted;
    }
  }
  return -1;
}

export interface CaptionChunk {
  words: Array<WordTimestamp & { globalIndex: number }>;
  startSec: number;
  endSec: number;
}

export function groupWordsIntoLines(
  words: WordTimestamp[],
  maxCharsPerLine = 26,
): CaptionChunk[] {
  if (words.length === 0) return [];

  const chunks: CaptionChunk[] = [];
  let current: Array<WordTimestamp & { globalIndex: number }> = [];
  let currentLen = 0;

  for (let i = 0; i < words.length; i += 1) {
    const w = words[i];
    const addedLen = current.length === 0 ? w.word.length : w.word.length + 1;
    const prev = current.length > 0 ? current[current.length - 1] : null;
    const prevEndsSentence = prev ? /[.?!]["'”’)]*$/.test(prev.word) : false;
    const hasLongPause = prev ? w.startSec - prev.endSec >= 0.45 : false;

    if (
      current.length > 0 &&
      (prevEndsSentence || hasLongPause || currentLen + addedLen > maxCharsPerLine)
    ) {
      chunks.push({
        words: current,
        startSec: current[0].startSec,
        endSec: current[current.length - 1].endSec,
      });
      current = [{ ...w, globalIndex: i }];
      currentLen = w.word.length;
    } else {
      current.push({ ...w, globalIndex: i });
      currentLen += addedLen;
    }
  }

  if (current.length > 0) {
    chunks.push({
      words: current,
      startSec: current[0].startSec,
      endSec: current[current.length - 1].endSec,
    });
  }

  return chunks;
}

export function formatSrtTimestamp(sec: number): string {
  const totalMs = Math.round(Math.max(0, sec) * 1000);
  const ms = totalMs % 1000;
  const totalSec = Math.floor(totalMs / 1000);
  const s = totalSec % 60;
  const totalMin = Math.floor(totalSec / 60);
  const m = totalMin % 60;
  const h = Math.floor(totalMin / 60);

  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}

export function timestampsToSrt(
  words: WordTimestamp[],
  opts?: {
    maxCharsPerLine?: number;
    minDurationSec?: number;
  },
): string {
  if (words.length === 0) return "";

  const maxCharsPerLine = opts?.maxCharsPerLine ?? 42;
  const minDurationSec = opts?.minDurationSec ?? 0.05;
  const chunks = groupWordsIntoLines(splitEmDashWords(words), maxCharsPerLine);

  const blocks = chunks.map((chunk, idx) => {
    const startSec = Math.max(0, chunk.startSec);
    let endSec = Math.max(startSec + minDurationSec, chunk.endSec);
    const next = chunks[idx + 1];
    if (next) {
      endSec = Math.max(startSec, Math.min(endSec, next.startSec));
    }
    const text = chunk.words.map((w) => w.word).join(" ");
    return `${idx + 1}\n${formatSrtTimestamp(startSec)} --> ${formatSrtTimestamp(endSec)}\n${text}`;
  });

  return `${blocks.join("\n\n")}\n`;
}
