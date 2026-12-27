import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import timestampsData from "./timestamps.json";

interface WordItem {
  index: number;
  word: string;
  start: number;
  end: number;
}

interface CaptionChunk {
  words: WordItem[];
  start: number;
  end: number;
}

// Group words into crisp 2-3 word chunks for high-retention Reels readability
function buildChunks(words: WordItem[]): CaptionChunk[] {
  const chunks: CaptionChunk[] = [];
  let i = 0;
  while (i < words.length) {
    const remaining = words.length - i;
    let take = 3;
    if (remaining === 4) take = 2;
    else if (remaining <= 3) take = remaining;
    else {
      // Break cleanly at punctuation
      const w0 = words[i].word;
      const w1 = words[i + 1].word;
      if (/[?.!,]$/.test(w0)) take = 1;
      else if (/[?.!,]$/.test(w1)) take = 2;
      else if ((w0.length + w1.length + words[i + 2].word.length) > 22) take = 2;
    }
    const slice = words.slice(i, i + take);
    chunks.push({
      words: slice,
      start: slice[0].start,
      end: slice[slice.length - 1].end,
    });
    i += take;
  }
  return chunks;
}

const ALL_WORDS: WordItem[] = timestampsData.words;
const CHUNKS: CaptionChunk[] = buildChunks(ALL_WORDS);

export const Captions: React.FC<{ fontFamily: string }> = ({ fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Keep first chunk visible on frame 0 so frame 0 is completely filled
  let activeChunk = CHUNKS[0];
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i];
    const nextStart = i + 1 < CHUNKS.length ? CHUNKS[i + 1].start : 999;
    const switchAt = i === CHUNKS.length - 1 ? 999 : (nextStart - c.end > 0.55 ? c.end + 0.35 : nextStart);
    if (t >= (i === 0 ? 0 : Math.min(c.start, (CHUNKS[i - 1].end + 0.35))) && t < switchAt) {
      activeChunk = c;
      break;
    }
  }

  const chunkStartFrame = Math.round(activeChunk.start * fps);
  const localFrame = Math.max(0, frame - chunkStartFrame);
  const pop =
    chunkStartFrame === 0
      ? 1
      : spring({
          frame: localFrame,
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.6 },
        });
  const chunkScale = interpolate(pop, [0, 1], [0.92, 1.0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 1475, // Inside 4:5 safe zone (y=285..1635)
        left: 52,
        right: 52,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px 26px",
          padding: "20px 42px",
          borderRadius: 28,
          background:
            "linear-gradient(135deg, rgba(13, 38, 88, 0.94) 0%, rgba(22, 58, 124, 0.92) 100%)",
          border: "3px solid rgba(255, 214, 102, 0.92)",
          boxShadow:
            "0 16px 40px rgba(10, 26, 62, 0.42), 0 0 26px rgba(255, 214, 102, 0.25)",
          transform: `scale(${chunkScale})`,
          maxWidth: 960,
        }}
      >
        {activeChunk.words.map((w) => {
          const isSpoken = t >= w.start && t <= w.end + 0.08;
          const isPast = t > w.end + 0.08;
          const wordFrame = Math.max(0, frame - Math.round(w.start * fps));
          const wordSpring = isSpoken
            ? spring({ frame: wordFrame, fps, config: { damping: 10, stiffness: 300, mass: 0.5 } })
            : 0;
          const wordScale = isSpoken ? interpolate(wordSpring, [0, 1], [1.0, 1.10]) : 1.0;

          return (
            <span
              key={w.index}
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
                display: "inline-block",
                transform: `scale(${wordScale})`,
                color: isSpoken ? "#FFD859" : isPast ? "#FFFDF7" : "rgba(235, 244, 255, 0.86)",
                textShadow: isSpoken
                  ? "0 0 22px rgba(255, 216, 89, 0.65), 0 3px 10px rgba(7, 18, 42, 0.7)"
                  : "0 3px 8px rgba(7, 18, 42, 0.55)",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
