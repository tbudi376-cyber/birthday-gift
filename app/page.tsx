"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import UnlockScreen from "@/components/UnlockScreen";
import IntroCinematic from "@/components/IntroCinematic";
import MiniGame from "@/components/MiniGame";
import LoveLetter from "@/components/LoveLetter";
import GrandFinale from "@/components/GrandFinale";

export default function Home() {
  // Step 0: UnlockScreen  → Step 1: IntroCinematic  → Step 2: MiniGame
  // Step 3: LoveLetter    → Step 4: GrandFinale
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  }, []);

  return (
    <main id="app-root" className="min-h-screen bg-[#0F0A1E]">
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <UnlockScreen key="step-0" onNext={nextStep} />
        )}
        {currentStep === 1 && (
          <IntroCinematic key="step-1" onNext={nextStep} />
        )}
        {currentStep === 2 && (
          <MiniGame key="step-2" onNext={nextStep} />
        )}
        {currentStep === 3 && (
          <LoveLetter key="step-3" onNext={nextStep} />
        )}
        {currentStep === 4 && <GrandFinale key="step-4" />}
      </AnimatePresence>
    </main>
  );
}
