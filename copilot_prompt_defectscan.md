# 🤖 GitHub Copilot Prompt — AR Wall Defect Detection App (Frontend Only Prototype)

---

## CONTEXT FOR COPILOT

I am building a **frontend-only prototype** of a mobile AR application for **architectural defect detection**.
The app scans walls using the device camera, detects **cracks** and **mold** using a pre-loaded mock ML model,
and generates an inspection report. This is a **proof of concept** — no backend, no real ML inference.
All data is mocked or simulated on the frontend to validate the UX and flow.

The stack is **React Native with Expo** (TypeScript).

---

## WHAT TO BUILD

Build a complete React Native (Expo) frontend prototype with the following screens and features.
Use **mock/simulated detection data** instead of a real ML model.

---

## SCREEN 1 — Home / Dashboard Screen

**File:** `app/index.tsx`

Create a home screen that shows:
- App name: **"DefectScan"** with a subtitle "AR Wall Inspection"
- A large **"Start New Inspection"** button (primary CTA)
- A list of **3 mock past inspections** with:
  - Property address
  - Date
  - Number of defects found
  - A colored risk badge: `High` (red) / `Medium` (orange) / `Low` (green)
  - Tap to open the report screen
- Bottom tab navigation with 3 tabs: **Home**, **Scan**, **Reports**

Mock data to use:
```ts
const mockInspections = [
  { id: '1', address: '12 Rue de la Paix, Paris', date: '2026-02-20', defects: 5, risk: 'High' },
  { id: '2', address: '45 Avenue Victor Hugo, Lyon', date: '2026-02-18', defects: 2, risk: 'Medium' },
  { id: '3', address: '8 Boulevard Gambetta, Marseille', date: '2026-02-15', defects: 0, risk: 'Low' },
]
```

---

## SCREEN 2 — AR Camera / Scan Screen

**File:** `app/scan.tsx`

This is the core screen. It should:

1. **Show a live camera feed** using `expo-camera`
2. **Overlay simulated bounding boxes** on top of the camera — drawn with React Native `View` absolutely
   positioned over the camera. Simulate 2–3 detections appearing after 2 seconds of scanning.
3. **Each bounding box** should show:
   - A colored border: orange for `crack`, green for `mold`
   - A label badge on top: `"🟠 CRACK — Moderate — 87%"` or `"🟢 MOLD — Minor — 73%"`
   - A pulsing animation on the border to simulate live detection
4. **Bottom panel** with:
   - Detection counter: `"2 defects detected"`
   - A **"📸 Capture & Log"** button that saves the current detections
   - A **"✅ Done Scanning"** button that goes to the report screen
5. **Top bar** with:
   - Room label: `"Room: Kitchen"` (tappable to change)
   - Wall selector: `"North Wall"` (tappable dropdown)

Mock detection data to simulate (appear after 2s):
```ts
const mockDetections = [
  {
    id: 'd1', type: 'crack', severity: 'Moderate', confidence: 0.87,
    box: { top: 180, left: 40, width: 160, height: 90 }
  },
  {
    id: 'd2', type: 'mold', severity: 'Minor', confidence: 0.73,
    box: { top: 320, left: 200, width: 120, height: 80 }
  },
]
```

Use `useEffect` with a `setTimeout` of 2000ms to simulate the model "loading and detecting".
Show a scanning animation (horizontal line sweeping the screen) during the 2s wait.

---

## SCREEN 3 — Defect Log / Review Screen

**File:** `app/review.tsx`

After scanning, show all captured defects:

- A scrollable list of logged defect cards. Each card shows:
  - A placeholder image (gray rectangle, label "Photo")
  - Defect type icon + label (`🟠 Crack` or `🟢 Mold`)
  - Severity badge (`Critical` / `Moderate` / `Minor`)
  - Confidence percentage
  - Room & wall location
  - An editable text input for inspector notes
  - A delete button (trash icon) to remove false positives
- A summary bar at the top: total defects, highest risk level
- A **"Generate Report"** button at the bottom → navigates to Report screen

Use this mock data:
```ts
const mockLoggedDefects = [
  { id: 'f1', type: 'crack', severity: 'Moderate', confidence: 0.87,
    room: 'Kitchen', wall: 'North Wall', notes: '' },
  { id: 'f2', type: 'mold',  severity: 'Minor',    confidence: 0.73,
    room: 'Kitchen', wall: 'North Wall', notes: '' },
  { id: 'f3', type: 'crack', severity: 'Critical', confidence: 0.94,
    room: 'Bathroom', wall: 'East Wall', notes: 'Near pipe — likely water damage' },
]
```

---

## SCREEN 4 — Report Screen

**File:** `app/report.tsx`

A read-only summary screen simulating the final inspection report:

- **Header section:**
  - Title: `"Inspection Report"`
  - Property address
  - Inspector name: `"J. Martin"` (hardcoded)
  - Date: today's date
  - Overall risk level badge (computed from defects)

- **Stats row** with 3 boxes:
  - Total defects found
  - Cracks count
  - Mold count

- **Defects table** (scrollable):
  - Columns: `#`, `Type`, `Severity`, `Confidence`, `Location`
  - Color-code rows: red for Critical, orange for Moderate, yellow for Minor

- **Recommendations section** (mocked):
  - If `crack Critical` → show: `"⚠️ Structural crack detected. Consult a structural engineer immediately."`
  - If `mold` → show: `"🟢 Mold presence detected. Apply antifungal treatment and investigate moisture source."`
  - If `crack Moderate` → show: `"🔧 Surface crack. Monitor over 30 days and apply sealant if widening."`

- **Export buttons row:**
  - `📄 Export PDF` → show a `Alert.alert("PDF export", "PDF would be generated and shared here.")`
  - `📊 Export Excel` → show a `Alert.alert("Excel export", "Excel file would be downloaded here.")`
  - `🔗 Share Report` → use `expo-sharing` or `Alert.alert`

---

## NAVIGATION

**File:** `app/_layout.tsx`

Use **Expo Router** with a tab layout:
- Tab 1: `index` — Home (icon: `home`)
- Tab 2: `scan` — Scan (icon: `camera`)
- Tab 3: `report` — Reports (icon: `file-text`)

Also set up a stack navigator so `review.tsx` is pushed on top of `scan.tsx` after scanning.

---

## DESIGN SYSTEM

Apply these styles consistently across all screens:

```ts
// constants/theme.ts
export const theme = {
  bg:       '#0f1117',
  surface:  '#1a1f2e',
  border:   '#2a3045',
  accent:   '#ff5c3a',   // primary — orange-red
  crack:    '#ff5c3a',   // crack color
  mold:     '#2ddc8f',   // mold color
  warning:  '#f0c040',   // moderate
  danger:   '#ff3b3b',   // critical
  success:  '#2ddc8f',   // low risk
  text:     '#e8eaf0',
  muted:    '#5a6278',
  radius:   10,
  font: {
    title:  { fontSize: 24, fontWeight: '800' as const, color: '#e8eaf0' },
    label:  { fontSize: 13, fontWeight: '600' as const, color: '#e8eaf0' },
    mono:   { fontSize: 11, fontFamily: 'monospace', color: '#5a6278' },
  }
}
```

Dark theme throughout. Use `StyleSheet.create` for all styles.

---

## PACKAGES TO INSTALL

```bash
npx create-expo-app DefectScan --template expo-template-blank-typescript
cd DefectScan

npx expo install expo-camera
npx expo install expo-router
npx expo install expo-sharing
npm install @expo/vector-icons
```

---

## IMPORTANT RULES FOR COPILOT

- **No backend calls** — all data is mocked with TypeScript constants
- **No real ML inference** — simulate with `setTimeout` + hardcoded detections
- **No real file generation** — PDF/Excel buttons show `Alert.alert` only
- Camera permission must be requested with `useCameraPermissions()`
- All screens must work on both **iOS and Android** (no platform-specific APIs)
- Use **functional components** with hooks only (`useState`, `useEffect`, `useRef`)
- Every detection bounding box must be an absolutely positioned `View` over the camera, NOT a canvas
- The scanning sweep animation must use `Animated.loop` + `Animated.timing`
- TypeScript strict mode — no `any` types

---

## FOLDER STRUCTURE TO GENERATE

```
DefectScan/
├── app/
│   ├── _layout.tsx          ← tab + stack navigator
│   ├── index.tsx            ← home / dashboard
│   ├── scan.tsx             ← AR camera + live detections
│   ├── review.tsx           ← defect log review
│   └── report.tsx           ← final report screen
├── constants/
│   ├── theme.ts             ← design system
│   └── mockData.ts          ← all mock inspections & detections
├── components/
│   ├── DefectCard.tsx       ← reusable defect card
│   ├── BoundingBox.tsx      ← AR overlay box component
│   ├── RiskBadge.tsx        ← High/Medium/Low colored badge
│   └── ScanSweep.tsx        ← animated scanning line
└── package.json
```

---

## START HERE

Generate the files in this order:
1. `constants/theme.ts`
2. `constants/mockData.ts`
3. `components/RiskBadge.tsx`
4. `components/BoundingBox.tsx`
5. `components/ScanSweep.tsx`
6. `components/DefectCard.tsx`
7. `app/_layout.tsx`
8. `app/index.tsx`
9. `app/scan.tsx`
10. `app/review.tsx`
11. `app/report.tsx`
