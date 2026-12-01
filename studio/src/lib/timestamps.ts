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

export interface WhisperInput {
  words?: WhisperWordInput[];
  segments?: Array<{
    words?: WhisperWordInput[];
  }>;
}

export interface ElevenLabsAlignmentInput {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

export function secToFrame(sec: number, fps: number): number {
  return Math.round(sec * fps);
}

export function frameToSec(frame: number, fps: number): number {
  return frame / fps;
}

export function normalizeWhisperTimestamps(input: WhisperInput): WordTimestamp[] {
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
    if (wordStart === null) {
      wordStart = starts[i];
    }
    currentWord += ch;
    wordEnd = ends[i];
  }
  flush();

  return words;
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

    if (current.length > 0 && currentLen + addedLen > maxCharsPerLine) {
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
