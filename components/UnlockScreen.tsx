"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, KeyRound } from "lucide-react";

// =============================================
// TODO: Ganti password dengan kata kunci rahasia kalian
// Perbandingan bersifat case-insensitive
// =============================================
const SECRET_PASSWORD = "onyoll13";

interface UnlockScreenProps {
  onNext: () => void;
}

export default function UnlockScreen({ onNext }: UnlockScreenProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password.toLowerCase().trim() === SECRET_PASSWORD.toLowerCase()) {
      // Correct! Play unlock animation then advance
      setIsUnlocking(true);
      setTimeout(onNext, 1000);
    } else {
      // Wrong — shake + show error
      setError(true);
      setShakeKey((prev) => prev + 1);
      setTimeout(() => setError(false), 2500);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 bg-[#0F0A1E]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5 } }}
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#FFD700]/[0.03] blur-[100px]" />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-sm w-full"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {/* Lock / Unlock icon */}
        <motion.div
          className="w-20 h-20 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center mb-8"
          animate={
            isUnlocking
              ? { scale: [1, 1.3, 0], rotate: [0, 0, 90] }
              : {}
          }
          transition={{ duration: 0.8 }}
        >
          {isUnlocking ? (
            <Unlock className="text-[#FFD700]" size={32} />
          ) : (
            <Lock className="text-white/60" size={32} />
          )}
        </motion.div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
          Ada Kejutan Untukmu
        </h1>
        <p className="text-sm text-white/50 mb-8">
          Masukkan kata kunci rahasia untuk membuka 🔐
        </p>

        {/* Password form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* Input with shake animation */}
          <motion.div
            key={shakeKey}
            animate={error ? { x: [-12, 12, -8, 8, -4, 4, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <div
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${error
                  ? "ring-2 ring-red-500/50"
                  : "ring-1 ring-white/10 focus-within:ring-[#FFD700]/30"
                }`}
            >
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <KeyRound
                  size={18}
                  className={
                    error ? "text-red-400" : "text-white/30"
                  }
                />
              </div>
              <input
                id="input-password"
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ketik kata kunci..."
                className="w-full bg-white/[0.06] text-white placeholder-white/25 pl-12 pr-4 py-4 text-center text-lg font-medium focus:outline-none focus:bg-white/[0.08] transition-colors"
                autoFocus
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </motion.div>

          {/* Error message */}
          <AnimatePresence>
            {error && (
              <motion.p
                className="text-red-400 text-sm font-medium"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                Kata kunci salah, coba lagi ya! 😅
              </motion.p>
            )}
          </AnimatePresence>

          {/* Submit button */}
          <motion.button
            id="btn-unlock"
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0F0A1E] font-display font-bold text-lg"
            whileTap={{ scale: 0.97 }}
            whileHover={{
              boxShadow: "0 0 30px rgba(255, 215, 0, 0.3)",
            }}
          >
            Buka 🔓
          </motion.button>
        </form>

        {/* Hint */}
        <p className="text-xs text-white/20 mt-6">
          {/* TODO: Ganti hint sesuai password yang kamu pilih */}
          💡 Hint: Panggilan sayang kamu untuknya
        </p>
      </motion.div>
    </motion.div>
  );
}
