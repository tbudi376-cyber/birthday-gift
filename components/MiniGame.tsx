"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Gamepad2 } from "lucide-react";

interface MiniGameProps {
  onNext: () => void;
}

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
}

// =============================================
// TODO: Sesuaikan pertanyaan, opsi, dan jawaban yang benar
// correctIndex dimulai dari 0 (0 = opsi pertama, 1 = opsi kedua, dst.)
// =============================================
const QUESTIONS: Question[] = [
  {
    question:
      "Di mana tempat pertama kali kita ketemu waktu masih kecil dulu?",
    options: [
      "Di Rumah Devi",
      "Di jembatan musi",
      "Di Bor 7",
      "Di Depan Camat",
    ],
    correctIndex: 0, // TODO: Ganti index jawaban yang benar
  },
  {
    question:
      "Kalau lagi nongkrong, menu jajan andalan kita biasanya apa?",
    options: ["Warkop 🍜", "Mie Gacoan 🍲", "Nasi padang 🥗"],
    correctIndex: 0, // TODO: Ganti index jawaban yang benar
  },
  {
    question: "Trip paling seru yang pernah kita lakuin bareng?",
    options: ["Gunung papandayan 🏝️", "Touring ciwidey 🌊"],
    correctIndex: 0, // TODO: Ganti index jawaban yang benar
  },
];

export default function MiniGame({ onNext }: MiniGameProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQ = QUESTIONS[questionIndex];
  const isCorrect = selectedOption === currentQ.correctIndex;

  const handleAnswer = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    if (optionIdx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }

    // Show feedback, then advance
    setTimeout(() => {
      if (questionIndex < QUESTIONS.length - 1) {
        setQuestionIndex((prev) => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        setShowResult(true);
        setTimeout(onNext, 2500);
      }
    }, 1500);
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 bg-[#0F0A1E]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5 } }}
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#E8A0BF]/[0.03] blur-[100px]" />

      <div className="relative z-10 w-full max-w-md">
        {!showResult ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={questionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              {/* Header */}
              <div className="flex items-center gap-2 mb-2">
                <Gamepad2 size={20} className="text-[#E8A0BF]" />
                <span className="text-sm font-medium text-[#E8A0BF]">
                  Kuis Persahabatan
                </span>
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-2 mb-8">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i < questionIndex
                      ? "w-8 bg-[#FFD700]"
                      : i === questionIndex
                        ? "w-12 bg-[#FFD700]"
                        : "w-8 bg-white/10"
                      }`}
                  />
                ))}
                <span className="text-xs text-white/30 ml-2">
                  {questionIndex + 1}/{QUESTIONS.length}
                </span>
              </div>

              {/* Question */}
              <h2 className="text-xl md:text-2xl font-display font-bold text-white text-center mb-8 leading-snug">
                {currentQ.question}
              </h2>

              {/* Options */}
              <div className="w-full space-y-3">
                {currentQ.options.map((option, i) => {
                  let style =
                    "bg-white/[0.06] border-white/10 hover:bg-white/[0.1]";

                  if (isAnswered) {
                    if (i === currentQ.correctIndex) {
                      style = "bg-green-500/20 border-green-500/50";
                    } else if (i === selectedOption && !isCorrect) {
                      style = "bg-red-500/20 border-red-500/50";
                    } else {
                      style =
                        "bg-white/[0.03] border-white/5 opacity-40";
                    }
                  }

                  return (
                    <motion.button
                      key={i}
                      className={`w-full px-5 py-4 rounded-2xl border text-left text-white font-medium transition-colors ${style}`}
                      onClick={() => handleAnswer(i)}
                      whileTap={!isAnswered ? { scale: 0.97 } : {}}
                      animate={
                        isAnswered &&
                          i === selectedOption &&
                          !isCorrect
                          ? { x: [-6, 6, -4, 4, 0] }
                          : {}
                      }
                      transition={{ duration: 0.4 }}
                      disabled={isAnswered}
                    >
                      <span className="flex items-center justify-between">
                        <span>{option}</span>
                        {isAnswered &&
                          i === currentQ.correctIndex && (
                            <CheckCircle
                              size={20}
                              className="text-green-400 shrink-0"
                            />
                          )}
                        {isAnswered &&
                          i === selectedOption &&
                          !isCorrect && (
                            <XCircle
                              size={20}
                              className="text-red-400 shrink-0"
                            />
                          )}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback text */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.p
                    className={`mt-5 text-sm font-medium ${isCorrect ? "text-green-400" : "text-red-400"
                      }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {isCorrect
                      ? "Benar! Kamu memang paling kenal aku! 🎉"
                      : "Oops, bukan itu jawabannya! 😜"}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        ) : (
          /* ===== Score result ===== */
          <motion.div
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring" }}
          >
            <div className="text-5xl mb-4">🎯</div>
            <h2 className="text-2xl font-display font-bold text-white mb-2">
              Skor kamu: {score}/{QUESTIONS.length}
            </h2>
            <p className="text-white/50 text-sm">
              {score === QUESTIONS.length
                ? "Sempurna! Kamu memang yang paling kenal aku! 💖"
                : score > 0
                  ? "Lumayan! Yang penting kita tetap sahabatan~ 😄"
                  : "Yah kurang tepat! Tapi nggak papa, yang penting sayang~ 💕"}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
