"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ChevronRight, Heart } from "lucide-react";

interface LoveLetterProps {
  onNext: () => void;
}

// =============================================
// TODO: Ganti isi surat di array LETTER_PARAGRAPHS
// Paragraf pertama = sapaan (ditampilkan dengan warna emas)
// Paragraf terakhir = tanda tangan (ditampilkan italic rose)
// =============================================
const LETTER_PARAGRAPHS = [
  "Dear ayangg ku yg bocil,",
  "Aku gatau yek belakangan ini permasalahan di hidup nga mungkin lagi kurang baik-baik saja dari kite terakhir betemu pasti cape banget karne banyak ditimpa kabar ga enak dalam satu waktu",
  "Semoga nga juge bisa sempetin baca pesan ini yek sebagai penghibur di umur nga yang dem dak bocil lagi (bepikir la seperempat abad neh)",
  "Terakhir kite betemu nga bilang banyak yang mau di ceritain ke ku. Maafin aku juge yek karne belum sempat untuk dengerin cerito dan keluh kesah nga belakangan ini",
  "Kalo emang perlu cerito atau ape tinggal cerito be yek yang di telpon juge dak pape aku dengerin. Pokok eh nga pasti bisa ngelewatin ini aku temenin ayang",
  "Selamat ulang tahun, sayangku. Semoga tahun ini membawa lebih banyak kebahagiaan, kesehatan, dan kejar mimpi-mimpi nga yang jadi kenyataan. 🎂",
  "Dengan sepenuh hati,\n— Ayang mu yg pulenn",
  // TODO: Ganti [Nama Kamu] dengan nama asli kamu 💌
];

export default function LoveLetter({ onNext }: LoveLetterProps) {
  const [phase, setPhase] = useState<"envelope" | "opening" | "reading">(
    "envelope"
  );

  // Auto-play envelope → opening → reading sequence
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("opening"), 1500);
    const t2 = setTimeout(() => setPhase("reading"), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 bg-[#0F0A1E] overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5 } }}
    >
      {/* Background glow */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#FFD700]/[0.03] blur-[100px]" />

      <div className="relative z-10 w-full max-w-md py-12">
        <AnimatePresence mode="wait">
          {/* ===== Envelope Phase (closed + opening) ===== */}
          {phase !== "reading" && (
            <motion.div
              key="envelope"
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5, y: -40 }}
              transition={{ type: "spring", duration: 0.8 }}
            >
              {/* Envelope graphic */}
              <motion.div
                className="relative w-64 h-44 mb-6"
                style={{ perspective: 600 }}
                animate={
                  phase === "opening"
                    ? { y: -10, rotateZ: [0, -3, 3, 0] }
                    : {}
                }
                transition={{ duration: 0.6 }}
              >
                {/* Envelope body */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-800 to-amber-950 rounded-xl shadow-2xl shadow-black/50 overflow-hidden">
                  {/* Inner V shadow */}
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: "polygon(0 0, 50% 55%, 100% 0)",
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.05))",
                    }}
                  />
                </div>

                {/* Envelope flap (triangular top) */}
                <motion.div
                  className="absolute inset-x-0 top-0 origin-top"
                  style={{
                    height: "55%",
                    clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                    background:
                      "linear-gradient(180deg, #92400e, #78350f)",
                    borderRadius: "12px 12px 0 0",
                  }}
                  animate={{
                    rotateX: phase === "opening" ? -160 : 0,
                  }}
                  transition={{
                    duration: 1,
                    ease: "easeInOut" as const,
                  }}
                />

                {/* Wax seal */}
                <motion.div
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg border-2 border-red-500/30"
                  animate={
                    phase === "opening"
                      ? { scale: 0, opacity: 0 }
                      : {}
                  }
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <Heart
                    size={18}
                    className="text-red-200"
                    fill="currentColor"
                  />
                </motion.div>
              </motion.div>

              {/* Status text */}
              <motion.p
                className="text-white/50 text-sm"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {phase === "envelope"
                  ? "Ada surat untukmu..."
                  : "Membuka..."}
              </motion.p>
            </motion.div>
          )}

          {/* ===== Reading Phase (letter content) ===== */}
          {phase === "reading" && (
            <motion.div
              key="letter"
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut" as const,
              }}
            >
              {/* Letter header */}
              <div className="flex items-center gap-2 mb-6">
                <Mail size={18} className="text-[#FFD700]" />
                <span className="text-sm font-medium text-[#FFD700]">
                  Surat Untukmu
                </span>
              </div>

              {/* Letter card */}
              <div className="w-full bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-3xl p-6 md:p-8 mb-8">
                {LETTER_PARAGRAPHS.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    className={`text-sm md:text-base leading-relaxed mb-4 last:mb-0 whitespace-pre-line ${i === 0
                      ? "text-[#FFD700] font-display font-semibold text-base md:text-lg"
                      : i === LETTER_PARAGRAPHS.length - 1
                        ? "text-[#E8A0BF] font-medium italic mt-6"
                        : "text-white/75"
                      }`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.3 + i * 0.2,
                      duration: 0.5,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Continue button */}
              <motion.button
                id="btn-to-finale"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0F0A1E] font-display font-bold text-base"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 }}
                whileTap={{ scale: 0.95 }}
                whileHover={{
                  boxShadow: "0 0 30px rgba(255, 215, 0, 0.3)",
                }}
                onClick={onNext}
              >
                Lanjut ke Kejutan
                <ChevronRight size={20} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
