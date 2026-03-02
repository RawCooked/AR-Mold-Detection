// ── Types ──────────────────────────────────────────────

export type RiskLevel = 'High' | 'Medium' | 'Low';
export type DefectType = 'crack' | 'mold';
export type Severity = 'Critical' | 'Moderate' | 'Minor';

export interface Inspection {
  id: string;
  address: string;
  date: string;
  defects: number;
  risk: RiskLevel;
}

export interface Detection {
  id: string;
  type: DefectType;
  severity: Severity;
  confidence: number;
  box: { top: number; left: number; width: number; height: number };
}

export interface LoggedDefect {
  id: string;
  type: DefectType;
  severity: Severity;
  confidence: number;
  room: string;
  wall: string;
  notes: string;
}

// ── Mock Past Inspections ──────────────────────────────

export const mockInspections: Inspection[] = [
  {
    id: '1',
    address: '12 Rue de la Paix, Paris',
    date: '2026-02-20',
    defects: 5,
    risk: 'High',
  },
  {
    id: '2',
    address: '45 Avenue Victor Hugo, Lyon',
    date: '2026-02-18',
    defects: 2,
    risk: 'Medium',
  },
  {
    id: '3',
    address: '8 Boulevard Gambetta, Marseille',
    date: '2026-02-15',
    defects: 0,
    risk: 'Low',
  },
];

// ── Mock Detections (camera overlay) ───────────────────

export const mockDetections: Detection[] = [
  {
    id: 'd1',
    type: 'crack',
    severity: 'Moderate',
    confidence: 0.87,
    box: { top: 180, left: 40, width: 160, height: 90 },
  },
  {
    id: 'd2',
    type: 'mold',
    severity: 'Minor',
    confidence: 0.73,
    box: { top: 320, left: 200, width: 120, height: 80 },
  },
];

// ── Mock Logged Defects (review screen) ────────────────

export const mockLoggedDefects: LoggedDefect[] = [
  {
    id: 'f1',
    type: 'crack',
    severity: 'Moderate',
    confidence: 0.87,
    room: 'Kitchen',
    wall: 'North Wall',
    notes: '',
  },
  {
    id: 'f2',
    type: 'mold',
    severity: 'Minor',
    confidence: 0.73,
    room: 'Kitchen',
    wall: 'North Wall',
    notes: '',
  },
  {
    id: 'f3',
    type: 'crack',
    severity: 'Critical',
    confidence: 0.94,
    room: 'Bathroom',
    wall: 'East Wall',
    notes: 'Near pipe — likely water damage',
  },
];

// ── Recommendations engine ─────────────────────────────

export function getRecommendations(defects: LoggedDefect[]): string[] {
  const recs: string[] = [];
  const hasCriticalCrack = defects.some(
    (d) => d.type === 'crack' && d.severity === 'Critical'
  );
  const hasModerateCrack = defects.some(
    (d) => d.type === 'crack' && d.severity === 'Moderate'
  );
  const hasMold = defects.some((d) => d.type === 'mold');

  if (hasCriticalCrack) {
    recs.push(
      '⚠️ Structural crack detected. Consult a structural engineer immediately.'
    );
  }
  if (hasModerateCrack) {
    recs.push(
      '🔧 Surface crack. Monitor over 30 days and apply sealant if widening.'
    );
  }
  if (hasMold) {
    recs.push(
      '🟢 Mold presence detected. Apply antifungal treatment and investigate moisture source.'
    );
  }
  if (recs.length === 0) {
    recs.push('✅ No significant defects found. Structure appears sound.');
  }
  return recs;
}

// ── Risk computation ───────────────────────────────────

export function computeOverallRisk(defects: LoggedDefect[]): RiskLevel {
  if (defects.some((d) => d.severity === 'Critical')) return 'High';
  if (defects.some((d) => d.severity === 'Moderate')) return 'Medium';
  return 'Low';
}
