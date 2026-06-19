"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

// =============================================
// TODO: Ganti video ID YouTube jika ingin lagu yang berbeda
// Ambil dari URL: https://youtu.be/VIDEO_ID_HERE
// =============================================
const YOUTUBE_VIDEO_ID = "V6cQ4LyvOgg";

// ===== Floating gold particles for ambient decoration =====
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background:
              Math.random() > 0.5
                ? "rgba(255, 215, 0, 0.6)"
                : "rgba(232, 160, 191, 0.5)",
          }}
          animate={{
            y: [0, -(20 + Math.random() * 40), 0],
            opacity: [0, 0.7, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 6,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ===== Confetti launcher (dynamic import) =====
async function fireConfetti() {
  const confetti = (await import("canvas-confetti")).default;
  const colors = [
    "#FFD700",
    "#FFA500",
    "#E8A0BF",
    "#FF69B4",
    "#FFFFFF",
    "#FF6347",
  ];

  // Big center burst
  confetti({
    particleCount: 150,
    spread: 120,
    origin: { x: 0.5, y: 0.5 },
    colors,
    startVelocity: 45,
    gravity: 0.8,
    ticks: 300,
  });

  // Continuous shower from both sides for 4 seconds
  const end = Date.now() + 4000;
  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export default function GrandFinale() {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  // Fire confetti on mount
  useEffect(() => {
    fireConfetti();
  }, []);

  // ===== YouTube iframe — direct embed + postMessage control =====
  // The iframe is placed behind all content via -z-50 so the browser
  // renders it (allowing audio playback) but the user can't see it.
  const handleIframeLoad = () => {
    // Give YouTube player ~1s to fully initialize after iframe loads
    setTimeout(() => setIsPlayerReady(true), 1000);
  };

  // Toggle music play/pause via postMessage
  const toggleMusic = () => {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow || !isPlayerReady) return;

    const command = isPlaying ? "pauseVideo" : "playVideo";
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: command, args: "" }),
      "*"
    );
    setIsPlaying(!isPlaying);
  };

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.5 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 overflow-y-auto overflow-x-hidden bg-[#0F0A1E]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* ===== Background layers ===== */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#1A0F2E] via-[#0F0A1E] to-[#0D081A] -z-20" />
      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#FFD700]/[0.05] blur-[120px] -z-10" />
      <div className="fixed bottom-[-5%] right-[-5%] w-[350px] h-[350px] rounded-full bg-[#E8A0BF]/[0.04] blur-[100px] -z-10" />

      <FloatingParticles />

      {/* ===== YouTube player — behind all content, not hidden ===== */}
      <iframe
        ref={iframeRef}
        src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?enablejsapi=1&autoplay=0&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&modestbranding=1&rel=0`}
        onLoad={handleIframeLoad}
        allow="autoplay; encrypted-media"
        className="fixed top-0 left-0 w-[300px] h-[170px] -z-50 pointer-events-none"
        title="Background Music"
        aria-hidden="true"
      />

      {/* ===== Main content ===== */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-md py-12"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Party emoji */}
        <motion.div className="text-5xl mb-3" variants={item}>
          🎉
        </motion.div>

        {/* ===== Happy Birthday — golden gradient with glow ===== */}
        <motion.div className="relative mb-2" variants={item}>
          {/* Glow behind text */}
          <div
            className="absolute inset-0 text-5xl md:text-7xl font-bold text-[#FFD700] blur-2xl opacity-30 select-none pointer-events-none"
            aria-hidden="true"
          >
            Happy Birthday!
          </div>
          <h1 className="relative text-5xl md:text-7xl font-display font-bold bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] bg-clip-text text-transparent">
            Happy Birthday!
          </h1>
        </motion.div>

        {/* Recipient name */}
        <motion.p
          className="text-xl md:text-2xl font-display text-[#E8A0BF] mb-8"
          variants={item}
        >
          {/* TODO: Ganti dengan nama penerima */}
          Untuk ayangg yang Paling Spesial 💖
        </motion.p>

        {/* ===== Polaroid photo ===== */}
        <motion.div className="relative mb-8" variants={item}>
          <motion.div
            className="bg-white p-3 pb-14 rounded-sm shadow-2xl shadow-black/50 relative"
            animate={{ rotate: [-2, 2, -1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          >
            <div className="w-56 h-56 md:w-64 md:h-64 overflow-hidden">
              {/*
                ====================================
                CARA PAKAI FOTO:
                1. Taruh file foto kamu di: public/photos/
                2. Rename jadi birthday.jpg (atau ganti nama di src)
                3. Foto akan otomatis tampil di sini
                ====================================
              */}
              <img
                src="/photos/birthday.jpg"
                alt="Birthday Photo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback jika foto belum ada
                  (e.target as HTMLImageElement).style.display = "none";
                  (
                    e.target as HTMLImageElement
                  ).parentElement!.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 flex items-center justify-center text-5xl select-none">📸</div>`;
                }}
              />
            </div>
            <p className="absolute bottom-4 left-0 right-0 text-center text-gray-400 text-sm italic">
              {/* TODO: Ganti caption polaroid */}
              Our Favorite Memory 💕
            </p>
          </motion.div>
        </motion.div>

        {/* ===== Music player button ===== */}
        <motion.button
          id="btn-play-music"
          className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-white/[0.08] border border-white/[0.12] backdrop-blur-sm text-white hover:bg-white/15 transition-all"
          variants={item}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause musik" : "Putar musik"}
        >
          <div className="relative flex items-center justify-center">
            {/* Pulsing ring when playing */}
            {isPlaying && (
              <motion.div
                className="absolute w-10 h-10 rounded-full border-2 border-[#FFD700]/40"
                animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
            <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center text-[#0F0A1E]">
              {isPlaying ? (
                <Pause size={15} fill="currentColor" />
              ) : (
                <Play
                  size={15}
                  fill="currentColor"
                  className="ml-0.5"
                />
              )}
            </div>
          </div>
          <span className="text-sm font-medium">
            {isPlaying ? "Pause Musik" : "Putar Musik 🎵"}
          </span>
        </motion.button>

        {/* Footer */}
        <motion.p
          className="text-xs text-white/25 mt-10"
          variants={item}
        >
          Made with ❤️ just for you
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
