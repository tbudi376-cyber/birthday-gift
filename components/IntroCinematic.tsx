"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface IntroCinematicProps {
  onNext: () => void;
}

// =============================================
// TODO: Ganti teks sapaan sesuai keinginan
// Setiap elemen array = satu baris baru
// Baris kosong ("") = jeda tambahan
// =============================================
const GREETING_LINES = ["Halo Bocilll", "", "Selamat Ulang Tahun!"];

const TYPING_SPEED = 80; // milidetik per karakter
const PAUSE_ON_NEWLINE = 600; // jeda tambahan saat baris baru
const AUTO_ADVANCE_DELAY = 3000; // delay sebelum auto-lanjut (ms)

export default function IntroCinematic({ onNext }: IntroCinematicProps) {
  const fullText = GREETING_LINES.join("\n");
  const [charCount, setCharCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Typewriter effect — reveal one character at a time
  useEffect(() => {
    if (charCount >= fullText.length) {
      setIsComplete(true);
      const timeout = setTimeout(onNext, AUTO_ADVANCE_DELAY);
      return () => clearTimeout(timeout);
    }

    const nextChar = fullText[charCount];
    const delay = nextChar === "\n" ? PAUSE_ON_NEWLINE : TYPING_SPEED;

    const timeout = setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timeout);
  }, [charCount, fullText, onNext]);

  // Split visible text into lines for rendering
  const visibleText = fullText.slice(0, charCount);
  const lines = visibleText.split("\n");

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-8 bg-[#0F0A1E] cursor-pointer select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
      onClick={onNext}
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#FFD700]/[0.03] blur-[120px]" />

      <div className="relative z-10 text-center">
        {lines.map((line, i) => (
          <p
            key={i}
            className={`font-display font-bold leading-relaxed ${line.length === 0
                ? "h-6"
                : i === 0
                  ? "text-3xl md:text-5xl text-white/80 mb-1"
                  : "text-4xl md:text-6xl bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] bg-clip-text text-transparent"
              }`}
          >
            {line}
            {/* Blinking cursor at the end of the last visible line */}
            {i === lines.length - 1 && !isComplete && line.length > 0 && (
              <motion.span
                className="inline-block w-[3px] h-[0.85em] bg-[#FFD700] ml-1 align-middle rounded-full"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </p>
        ))}
      </div>

      {/* Tap to continue hint */}
      <AnimatePresenceWrapper isComplete={isComplete} />
    </motion.div>
  );
}

// Extracted to avoid conditional hook rendering issues
function AnimatePresenceWrapper({ isComplete }: { isComplete: boolean }) {
  if (!isComplete) return null;
  return (
    <motion.p
      className="absolute bottom-12 text-sm text-white/30"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.5, 1] }}
      transition={{ delay: 0.5, duration: 2, repeat: Infinity }}
    >
      Tap di mana saja untuk lanjut →
    </motion.p>
  );
}
