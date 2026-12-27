// Shared, fully local RetailGuard sample records.
// Used by /wireframes, /flow and /high-fi. No network requests are made from this module.

export type CameraStatus = 'Online' | 'Reconnecting';
export type IncidentStatus = 'Pending Review' | 'Acknowledged' | 'Dismissed' | 'Historical Sync';
export type GuardShift = 'Evening Shift' | 'Morning Shift';

export interface CameraZone {
  id: 'CAM-01' | 'CAM-02' | 'CAM-03' | 'CAM-04';
  zone: string;
  status: CameraStatus;
  fps: number;
  /** Masked on purpose: credentials are never shown in the UI. */
  rtspMasked: string;
  autoReconnect: boolean;
  attempt?: string;
}

export interface Incident {
  id: string;
  zone: string;
  cam: CameraZone['id'];
  score: number;
  trigger: 'hand_to_pocket' | 'hand_to_bag' | 'hand_to_jacket';
  track: string;
  time: string;
  status: IncidentStatus;
  note?: string;
  deliveryMs?: number;
}

export interface Guard {
  name: string;
  shift: GuardShift;
  onDuty: boolean;
  initials: string;
}

export const STORE = {
  name: 'Lahore Mart — Johar Town Branch',
  code: 'Store #RG-01',
  pairingKey: 'RG-01-JOHAR',
  timezone: 'PKT (UTC+5)',
} as const;

export const CAMERAS: CameraZone[] = [
  {
    id: 'CAM-01',
    zone: 'Aisle 2 — Cosmetics',
    status: 'Online',
    fps: 18,
    rtspMasked: 'rtsp://***:****@192.168.1.101:554/stream1',
    autoReconnect: true,
  },
  {
    id: 'CAM-02',
    zone: 'Aisle 4 — Electronics',
    status: 'Online',
    fps: 17,
    rtspMasked: 'rtsp://***:****@192.168.1.102:554/stream1',
    autoReconnect: true,
  },
  {
    id: 'CAM-03',
    zone: 'Aisle 6 — Pharmacy',
    status: 'Reconnecting',
    fps: 0,
    rtspMasked: 'rtsp://***:****@192.168.1.103:554/stream1',
    autoReconnect: true,
    attempt: 'attempt 2/5',
  },
  {
    id: 'CAM-04',
    zone: 'Main Checkout Exit',
    status: 'Online',
    fps: 20,
    rtspMasked: 'rtsp://***:****@192.168.1.104:554/stream1',
    autoReconnect: false,
  },
];

export const INCIDENTS: Incident[] = [
  {
    id: 'INC-9041',
    zone: 'Aisle 2 — Cosmetics',
    cam: 'CAM-01',
    score: 91,
    trigger: 'hand_to_pocket',
    track: 'TRK-14',
    time: '18:42:15',
    status: 'Pending Review',
    deliveryMs: 1380,
  },
  {
    id: 'INC-9038',
    zone: 'Aisle 4 — Electronics',
    cam: 'CAM-02',
    score: 87,
    trigger: 'hand_to_bag',
    track: 'TRK-11',
    time: '18:31:09',
    status: 'Acknowledged',
    note: 'Acknowledged by Bilal Raza',
  },
  {
    id: 'INC-9031',
    zone: 'Aisle 6 — Pharmacy',
    cam: 'CAM-03',
    score: 85,
    trigger: 'hand_to_pocket',
    track: 'TRK-09',
    time: '17:58:44',
    status: 'Dismissed',
    note: 'False Alarm — Putting phone back',
  },
  {
    id: 'INC-9027',
    zone: 'Main Checkout Exit',
    cam: 'CAM-04',
    score: 89,
    trigger: 'hand_to_jacket',
    track: 'TRK-06',
    time: '17:12:03',
    status: 'Acknowledged',
  },
  {
    id: 'INC-9020',
    zone: 'Aisle 2 — Cosmetics',
    cam: 'CAM-01',
    score: 86,
    trigger: 'hand_to_bag',
    track: 'TRK-03',
    time: '16:45:18',
    status: 'Historical Sync',
    note: 'Recovered after brief offline drop — NO guard vibration spam',
  },
  {
    id: 'INC-9014',
    zone: 'Aisle 4 — Electronics',
    cam: 'CAM-02',
    score: 93,
    trigger: 'hand_to_pocket',
    track: 'TRK-02',
    time: '15:52:41',
    status: 'Acknowledged',
  },
];

export const GUARDS: Guard[] = [
  { name: 'Bilal Raza', shift: 'Evening Shift', onDuty: true, initials: 'BR' },
  { name: 'Usman Tariq', shift: 'Evening Shift', onDuty: true, initials: 'UT' },
  { name: 'Hamza Malik', shift: 'Morning Shift', onDuty: false, initials: 'HM' },
];

export const STAFF = [
  { name: 'Tariq Mahmood', role: 'Admin' },
  { name: 'Sana Farooq', role: 'Manager' },
] as const;

export const KPI = {
  onlineCameras: 3,
  totalCameras: 4,
  reconnecting: 1,
  avgDeliveryMs: 1380,
  fpsTarget: 18,
  retentionDays: 7,
} as const;

export const HEATMAP_ZONES = [
  { zone: 'Aisle 2 — Cosmetics', count: 5, level: 'High' as const },
  { zone: 'Aisle 4 — Electronics', count: 4, level: 'High' as const },
  { zone: 'Aisle 6 — Pharmacy', count: 2, level: 'Medium' as const },
  { zone: 'Main Checkout Exit', count: 3, level: 'Medium' as const },
  { zone: 'Aisle 1 — Grocery', count: 0, level: 'Low' as const },
  { zone: 'Aisle 3 — Stationery', count: 0, level: 'Low' as const },
];

export const BENCHMARKS = [
  { metric: 'Concealment Detection Accuracy', target: '>85%', owner: 'Ahmad Nawaz (AI & CV)', status: 'TARGET' },
  { metric: 'Alert Delivery Latency', target: '<2,000 ms', owner: 'Abubakar (Backend)', status: 'TARGET' },
  { metric: 'Trigger Score Threshold', target: '≥85%', owner: 'Ahmad Nawaz (AI & CV)', status: 'DESIGNED' },
  { metric: 'Skeletal Landmarks Tracked', target: '33 pts', owner: 'Ahmad Nawaz (AI & CV)', status: 'DESIGNED' },
  { metric: 'Pre/Post Evidence Clip', target: '10 s', owner: 'Abubakar (Backend)', status: 'DESIGNED' },
  { metric: 'Signed Link Expiry TTL', target: '900 s', owner: 'Abubakar (Backend)', status: 'DESIGNED' },
  { metric: 'Local Video Retention', target: '7 days', owner: 'Ahmad Nawaz (AI & CV)', status: 'DESIGNED' },
  { metric: 'Concurrent Pilot Feeds', target: '4 cams', owner: 'Syed Gohar Alam (Frontend)', status: 'TARGET' },
  { metric: 'Offline Sync Batch Limit', target: '25 events', owner: 'Abubakar (Backend)', status: 'DESIGNED' },
] as const;

export const TEAM = [
  { name: 'Ahmad Nawaz', role: 'Scrum Master · AI & CV' },
  { name: 'Abubakar', role: 'Backend' },
  { name: 'Syed Gohar Alam', role: 'Frontend, Mobile & QA' },
] as const;

export const ADVISOR = 'Ms. Rabia Arshad — Advisor / Product Owner';

export const PRIVACY_LABEL = 'EVENT-TRIGGERED FACE SNAPSHOT · HUMAN REVIEW ONLY';
export const PRIVACY_FALLBACK = 'Upper-body crop fallback if face is occluded';
export const CLIP_SECONDS = 10;
export const LINK_TTL_SECONDS = 900;
/** Remaining validity shown on the review UI: 14:32 (signed link TTL minus elapsed time). */
export const LINK_REMAINING_SECONDS = 872;

/** Formats seconds as MM:SS for expiry tags. */
export function formatMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60)
    .toString()
    .padStart(2, '0');
  const s = (safe % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
