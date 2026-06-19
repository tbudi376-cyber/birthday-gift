# 🎂 5-Step Birthday Story — Walkthrough

## Project Pivot

Proyek dirombak total dari konsep **"Digital Scratch-Off"** menjadi **"5-Step Birthday Story"** — sebuah SPA interaktif dengan 5 sekuens cerita bersambung.

---

## What Changed

### Deleted (2 files)
- `components/ScratchCard.tsx`
- `components/BirthdayReveal.tsx`

### Created (5 new components)

| File | Step | Deskripsi |
|------|------|-----------|
| [UnlockScreen.tsx](file:///d:/web-tubagus/web_birthday/components/UnlockScreen.tsx) | 0 | 🔒 Password lock screen + shake error |
| [IntroCinematic.tsx](file:///d:/web-tubagus/web_birthday/components/IntroCinematic.tsx) | 1 | ✨ Typewriter greeting + auto-advance |
| [MiniGame.tsx](file:///d:/web-tubagus/web_birthday/components/MiniGame.tsx) | 2 | 🎮 3-question friendship quiz |
| [LoveLetter.tsx](file:///d:/web-tubagus/web_birthday/components/LoveLetter.tsx) | 3 | 💌 Animated envelope + personal letter |
| [GrandFinale.tsx](file:///d:/web-tubagus/web_birthday/components/GrandFinale.tsx) | 4 | 🎉 Confetti + golden text + foto + musik |

### Modified (1 file)
| [page.tsx](file:///d:/web-tubagus/web_birthday/app/page.tsx) | — | Orchestrator: `currentStep` + `AnimatePresence` |

---

## Architecture

```mermaid
graph TD
    P["page.tsx<br/>currentStep state"] --> S0["Step 0: UnlockScreen"]
    P --> S1["Step 1: IntroCinematic"]
    P --> S2["Step 2: MiniGame"]
    P --> S3["Step 3: LoveLetter"]
    P --> S4["Step 4: GrandFinale"]
    S0 -->|password OK| S1
    S1 -->|auto/tap| S2
    S2 -->|3 soal selesai| S3
    S3 -->|klik Lanjut| S4
```

Each component receives an `onNext` callback and calls it to advance to the next step. `AnimatePresence mode="wait"` handles the crossfade transition.

---

## Verification

| Check | Result |
|-------|--------|
| TypeScript | ✅ Pass |
| Build | ✅ Success (0 errors, 0 warnings) |
| Dev server | ✅ Running on http://localhost:3000 |

---

## How to Customize

### 🔑 Password — [UnlockScreen.tsx](file:///d:/web-tubagus/web_birthday/components/UnlockScreen.tsx)
```tsx
// Baris ~11 — ganti password
const SECRET_PASSWORD = "sayang";
// Baris ~124 — ganti hint
💡 Hint: Panggilan sayang kamu untuknya
```

### ✨ Sapaan — [IntroCinematic.tsx](file:///d:/web-tubagus/web_birthday/components/IntroCinematic.tsx)
```tsx
// Baris ~14 — ganti teks sapaan
const GREETING_LINES = ["Halo...", "", "Selamat Ulang Tahun!"];
```

### 🎮 Kuis — [MiniGame.tsx](file:///d:/web-tubagus/web_birthday/components/MiniGame.tsx)
```tsx
// Baris ~20-41 — ganti pertanyaan, opsi, dan correctIndex
const QUESTIONS: Question[] = [
  { question: "...", options: ["A", "B", "C"], correctIndex: 0 },
  // ...
];
```

### 💌 Surat — [LoveLetter.tsx](file:///d:/web-tubagus/web_birthday/components/LoveLetter.tsx)
```tsx
// Baris ~16-23 — ganti isi surat
const LETTER_PARAGRAPHS = [
  "Dear sayang,",
  "...",
  "Dengan sepenuh hati,\n— [Nama Kamu]",
];
```

### 📸 Foto & 🎵 Musik — [GrandFinale.tsx](file:///d:/web-tubagus/web_birthday/components/GrandFinale.tsx)
```tsx
// Cari: TODO: INSERT IMAGE URL
// Cari: TODO: INSERT AUDIO FILE HERE
// Cari: TODO: Ganti dengan nama penerima
// Cari: TODO: Ganti caption polaroid
```
