import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface WordTimestamp {
  index: number;
  word: string;
  start: number;
  end: number;
}

interface Chunk {
  words: WordTimestamp[];
  start: number;
  end: number;
}

// Group words into 2–3 word chunks respecting sentence punctuation boundaries
export function buildChunks(words: WordTimestamp[]): Chunk[] {
  const chunks: Chunk[] = [];
  let buf: WordTimestamp[] = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    buf.push(w);
    const endsSentence = /[.?!:;]$/.test(w.word);
    const endsClause = /,$/.test(w.word);
    const charLen = buf.reduce((s, x) => s + x.word.length, 0);

    const nextW = i + 1 < words.length ? words[i + 1] : null;
    const hasPauseAfter = nextW ? nextW.start - w.end >= 0.28 : false;

    if (
      buf.length >= 3 ||
      endsSentence ||
      hasPauseAfter ||
      (endsClause && buf.length >= 2) ||
      (charLen >= 18 && buf.length >= 2)
    ) {
      chunks.push({
        words: buf,
        start: buf[0].start,
        end: buf[buf.length - 1].end,
      });
      buf = [];
    }
  }
  if (buf.length > 0) {
    chunks.push({
      words: buf,
      start: buf[0].start,
      end: buf[buf.length - 1].end,
    });
  }
  return chunks;
}

export const Captions: React.FC<{
  words: WordTimestamp[];
}> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const chunks = React.useMemo(() => buildChunks(words), [words]);

  // Always show a chunk on frame 0 (first chunk), and hold last chunk gently during outro
  let activeChunk = chunks[0];
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const nextStart = i + 1 < chunks.length ? chunks[i + 1].start : 999;
    if (t >= c.start - 0.04 && t < nextStart - 0.04) {
      activeChunk = c;
      break;
    }
    if (t >= c.start) {
      activeChunk = c;
    }
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: "16px 34px",
        borderRadius: 24,
        background: "rgba(6, 14, 34, 0.84)",
        border: "1.8px solid rgba(244, 201, 103, 0.42)",
        boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
        maxWidth: 960,
        flexWrap: "nowrap",
      }}
    >
      {activeChunk.words.map((w) => {
        const isSpoken = t >= w.start - 0.03 && t <= w.end + 0.08;
        const isPast = t > w.end + 0.08;
        const pop = isSpoken
          ? spring({
              frame: Math.max(0, Math.round((t - w.start) * fps)),
              fps,
              config: { damping: 14, stiffness: 260 },
            })
          : 0;

        return (
          <span
            key={w.index}
            style={{
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.1,
              color: isSpoken ? "#F6CC67" : isPast ? "#F4F6FB" : "#C9D4EA",
              textShadow: isSpoken
                ? "0 0 22px rgba(246, 204, 103, 0.55), 0 4px 12px rgba(0,0,0,0.8)"
                : "0 4px 12px rgba(0, 0, 0, 0.75)",
              transform: isSpoken ? `scale(${1 + 0.07 * pop})` : "scale(1)",
              display: "inline-block",
              whiteSpace: "nowrap",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
