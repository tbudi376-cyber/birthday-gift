# 🎂 5-Step Birthday Story — PRD

## 1. Project Overview

Web app ucapan ulang tahun berbentuk **Single-Page Application (SPA)** dengan **5 sekuens cerita** yang bersambung. User menjalani perjalanan interaktif — mulai dari unlock screen, sapaan sinematik, kuis persahabatan, surat cinta, hingga grand finale dengan confetti.

---

## 2. Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 |
| Animasi | Framer Motion (`AnimatePresence`, variants) |
| Confetti | `canvas-confetti` (sudah terinstall) |
| Icons | `lucide-react` (sudah terinstall) |
| Fonts | Inter + Outfit (Google Fonts) |

## 3. State Management

```tsx
// page.tsx — orchestrator
const [currentStep, setCurrentStep] = useState(0);

<AnimatePresence mode="wait">
  {currentStep === 0 && <UnlockScreen onNext={nextStep} />}
  {currentStep === 1 && <IntroCinematic onNext={nextStep} />}
  {currentStep === 2 && <MiniGame onNext={nextStep} />}
  {currentStep === 3 && <LoveLetter onNext={nextStep} />}
  {currentStep === 4 && <GrandFinale />}
</AnimatePresence>
```

---

## 4. User Flow (5 Steps)

```mermaid
graph LR
    S0["🔒 Step 0\nUnlockScreen"] -->|password benar| S1["✨ Step 1\nIntroCinematic"]
    S1 -->|auto/tap| S2["🎮 Step 2\nMiniGame"]
    S2 -->|3 soal selesai| S3["💌 Step 3\nLoveLetter"]
    S3 -->|klik Lanjut| S4["🎉 Step 4\nGrandFinale"]
```

### Step 0: UnlockScreen
- Input password + tombol "Buka"
- Shake animation jika salah
- TODO marker untuk password

### Step 1: IntroCinematic
- Typewriter effect: "Halo..." → "Selamat Ulang Tahun!"
- Blinking cursor
- Auto-advance setelah selesai atau tap to skip

### Step 2: MiniGame
- 3 pertanyaan multiple choice
- Progress bar (1/3, 2/3, 3/3)
- Feedback benar (hijau ✅) / salah (merah ❌ + shake)
- Skor akhir sebelum lanjut

### Step 3: LoveLetter
- Envelope animation (muncul → flap terbuka → surat naik)
- Teks surat personal dengan staggered fade-in
- Tombol "Lanjut ke Kejutan →"

### Step 4: GrandFinale
- Confetti meledak dari center + sides
- "Happy Birthday!" teks emas raksasa
- Foto polaroid (placeholder + TODO)
- Audio player sederhana
- Floating gold particles

---

## 5. Proposed Changes

### [DELETE] ScratchCard.tsx, BirthdayReveal.tsx

### [NEW] Components (5 files)

| File | Step | Deskripsi |
|------|------|-----------|
| [UnlockScreen.tsx](file:///d:/web-tubagus/web_birthday/components/UnlockScreen.tsx) | 0 | Password input + shake error |
| [IntroCinematic.tsx](file:///d:/web-tubagus/web_birthday/components/IntroCinematic.tsx) | 1 | Typewriter greeting |
| [MiniGame.tsx](file:///d:/web-tubagus/web_birthday/components/MiniGame.tsx) | 2 | 3-question quiz |
| [LoveLetter.tsx](file:///d:/web-tubagus/web_birthday/components/LoveLetter.tsx) | 3 | Envelope + surat personal |
| [GrandFinale.tsx](file:///d:/web-tubagus/web_birthday/components/GrandFinale.tsx) | 4 | Confetti + foto + musik |

### [MODIFY] [page.tsx](file:///d:/web-tubagus/web_birthday/app/page.tsx)
Orchestrator: `currentStep` state + `AnimatePresence`

### [MODIFY] [globals.css](file:///d:/web-tubagus/web_birthday/app/globals.css), [layout.tsx](file:///d:/web-tubagus/web_birthday/app/layout.tsx)
Minor updates

---

## 6. Verification
- `npm run build` sukses
- Dev server berjalan
- Semua 5 step bisa dilalui secara sequential
- Transisi antar step smooth (crossfade)
- Mobile responsive & dark mode
