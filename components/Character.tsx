import React from "react";

/**
 * El Jannah chicken mascot slot. Playful contexts ONLY (promos, social, rewards,
 * top-of-page banners) — never franchising/investor/corporate. Drop the official
 * artwork into characters/svg/ and point `src` at it (see characters/README.md).
 */
export interface CharacterProps {
  side?: "left" | "right";
  src?: string;
  className?: string;
}

export function Character({ side = "left", src, className = "" }: CharacterProps) {
  if (!src) {
    return (
      <span
        role="img"
        aria-label="El Jannah chicken mascot"
        className={`inline-block text-[2rem] ${className}`}
        style={{ transform: side === "right" ? "scaleX(-1)" : undefined }}
      >
        🐔
      </span>
    );
  }
  return (
    <img
      src={src}
      alt="El Jannah chicken mascot"
      className={className}
      style={{ transform: side === "right" ? "scaleX(-1)" : undefined }}
    />
  );
}

export default Character;
