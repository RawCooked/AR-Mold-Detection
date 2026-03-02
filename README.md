# DefectScan — AR Wall Inspection Prototype

A React Native (Expo) frontend prototype for architectural defect detection.
Scans walls via device camera, simulates crack/mold detection with mock ML data,
and generates inspection reports.

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (iOS/Android)

### Install & Run

```bash
cd DefectScan
npm install
npx expo start
```

Scan the QR code with Expo Go to launch on your device.

## Project Structure

```
DefectScan/
├── app/
│   ├── _layout.tsx       ← Tab navigator (Home, Scan, Review, Reports)
│   ├── index.tsx         ← Home / Dashboard screen
│   ├── scan.tsx          ← AR Camera + live detection overlays
│   ├── review.tsx        ← Defect log review & editing
│   └── report.tsx        ← Final inspection report
├── components/
│   ├── BoundingBox.tsx   ← Pulsing detection overlay box
│   ├── DefectCard.tsx    ← Editable defect card with notes
│   ├── RiskBadge.tsx     ← High/Medium/Low colored badge
│   └── ScanSweep.tsx     ← Animated scanning line
├── constants/
│   ├── theme.ts          ← Dark theme design system
│   └── mockData.ts       ← Types, mock data, recommendations engine
├── assets/               ← App icons & splash (placeholder)
├── app.json              ← Expo configuration
├── package.json
└── tsconfig.json
```

## Screens

1. **Home** — Dashboard with past inspections & "Start New Inspection" CTA
2. **Scan** — Live camera feed with simulated bounding box detections
3. **Review** — Edit/delete logged defects, add inspector notes
4. **Report** — Read-only summary with stats table, recommendations, export buttons

## Tech Stack

- React Native + Expo SDK 52
- Expo Router (file-based navigation)
- expo-camera (live camera feed)
- TypeScript (strict mode)
- No backend — all data is mocked
"# AR-Mold-Detection" 
