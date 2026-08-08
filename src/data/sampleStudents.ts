import { RawStudent } from '../types';

export const SAMPLE_STUDENTS: RawStudent[] = [
  // Grade 9
  { id: 's1', name: 'Alexander Wright', grade: '9A', studentId: 'STU-9001' },
  { id: 's2', name: 'Sophia Martinez', grade: '9A', studentId: 'STU-9002' },
  { id: 's3', name: 'Ethan Chen', grade: '9A', studentId: 'STU-9003' },
  { id: 's4', name: 'Emma Watson', grade: '9B', studentId: 'STU-9004' },
  { id: 's5', name: 'Lucas Silva', grade: '9B', studentId: 'STU-9005' },
  { id: 's6', name: 'Mia Johnson', grade: '9B', studentId: 'STU-9006' },
  { id: 's7', name: 'Benjamin Lee', grade: '9A', studentId: 'STU-9007' },
  { id: 's8', name: 'Charlotte Brown', grade: '9B', studentId: 'STU-9008' },
  { id: 's9', name: 'Daniel Kim', grade: '9A', studentId: 'STU-9009' },
  { id: 's10', name: 'Amelia Taylor', grade: '9B', studentId: 'STU-9010' },

  // Grade 10
  { id: 's11', name: 'Liam Garcia', grade: '10A', studentId: 'STU-1001' },
  { id: 's12', name: 'Olivia Miller', grade: '10A', studentId: 'STU-1002' },
  { id: 's13', name: 'Noah Davis', grade: '10A', studentId: 'STU-1003' },
  { id: 's14', name: 'Ava Rodriguez', grade: '10B', studentId: 'STU-1004' },
  { id: 's15', name: 'William Wilson', grade: '10B', studentId: 'STU-1005' },
  { id: 's16', name: 'Isabella Anderson', grade: '10B', studentId: 'STU-1006' },
  { id: 's17', name: 'James Thomas', grade: '10A', studentId: 'STU-1007' },
  { id: 's18', name: 'Harper Jackson', grade: '10B', studentId: 'STU-1008' },
  { id: 's19', name: 'Logan White', grade: '10A', studentId: 'STU-1009' },
  { id: 's20', name: 'Evelyn Harris', grade: '10B', studentId: 'STU-1010' },

  // Grade 11
  { id: 's21', name: 'Oliver Martin', grade: '11A', studentId: 'STU-1101' },
  { id: 's22', name: 'Abigail Thompson', grade: '11A', studentId: 'STU-1102' },
  { id: 's23', name: 'Elijah Garcia', grade: '11A', studentId: 'STU-1103' },
  { id: 's24', name: 'Emily Martinez', grade: '11B', studentId: 'STU-1104' },
  { id: 's25', name: 'Henry Robinson', grade: '11B', studentId: 'STU-1105' },
  { id: 's26', name: 'Elizabeth Clark', grade: '11B', studentId: 'STU-1106' },
  { id: 's27', name: 'Mason Lewis', grade: '11A', studentId: 'STU-1107' },
  { id: 's28', name: 'Camila Lee', grade: '11B', studentId: 'STU-1108' },
  { id: 's29', name: 'Michael Walker', grade: '11A', studentId: 'STU-1109' },
  { id: 's30', name: 'Ella Hall', grade: '11B', studentId: 'STU-1110' },

  // Grade 12
  { id: 's31', name: 'Jacob Allen', grade: '12A', studentId: 'STU-1201' },
  { id: 's32', name: 'Scarlett Young', grade: '12A', studentId: 'STU-1202' },
  { id: 's33', name: 'Sebastian Hernandez', grade: '12A', studentId: 'STU-1203' },
  { id: 's34', name: 'Victoria King', grade: '12B', studentId: 'STU-1204' },
  { id: 's35', name: 'Jack Wright', grade: '12B', studentId: 'STU-1205' },
  { id: 's36', name: 'Grace Lopez', grade: '12B', studentId: 'STU-1206' },
  { id: 's37', name: 'Aiden Scott', grade: '12A', studentId: 'STU-1207' },
  { id: 's38', name: 'Chloe Green', grade: '12B', studentId: 'STU-1208' },
  { id: 's39', name: 'Owen Adams', grade: '12A', studentId: 'STU-1209' },
  { id: 's40', name: 'Penelope Baker', grade: '12B', studentId: 'STU-1210' },

  // Additional students to populate multiple rooms easily
  { id: 's41', name: 'Samuel Gonzalez', grade: '9A', studentId: 'STU-9011' },
  { id: 's42', name: 'Layla Nelson', grade: '9B', studentId: 'STU-9012' },
  { id: 's43', name: 'Matthew Carter', grade: '10A', studentId: 'STU-1011' },
  { id: 's44', name: 'Riley Mitchell', grade: '10B', studentId: 'STU-1012' },
  { id: 's45', name: 'Joseph Perez', grade: '11A', studentId: 'STU-1111' },
  { id: 's46', name: 'Nora Roberts', grade: '11B', studentId: 'STU-1112' },
  { id: 's47', name: 'Levi Turner', grade: '12A', studentId: 'STU-1211' },
  { id: 's48', name: 'Zoey Phillips', grade: '12B', studentId: 'STU-1212' },
  { id: 's49', name: 'David Campbell', grade: '9A', studentId: 'STU-9013' },
  { id: 's50', name: 'Hannah Parker', grade: '10B', studentId: 'STU-1013' },

  { id: 's51', name: 'Anthony Evans', grade: '11A', studentId: 'STU-1113' },
  { id: 's52', name: 'Lillian Edwards', grade: '12B', studentId: 'STU-1213' }
];

export const GRADE_COLORS: Record<string, { bg: string; text: string; border: string; ring: string }> = {
  '9A': { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-300', ring: 'ring-emerald-500' },
  '9B': { bg: 'bg-teal-50', text: 'text-teal-800', border: 'border-teal-300', ring: 'ring-teal-500' },
  '10A': { bg: 'bg-sky-50', text: 'text-sky-800', border: 'border-sky-300', ring: 'ring-sky-500' },
  '10B': { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-300', ring: 'ring-blue-500' },
  '11A': { bg: 'bg-indigo-50', text: 'text-indigo-800', border: 'border-indigo-300', ring: 'ring-indigo-500' },
  '11B': { bg: 'bg-purple-50', text: 'text-purple-800', border: 'border-purple-300', ring: 'ring-purple-500' },
  '12A': { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300', ring: 'ring-amber-500' },
  '12B': { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-300', ring: 'ring-rose-500' },
};

// Fallback palette generator for any unmapped grades
export function getGradeStyle(grade: string) {
  if (GRADE_COLORS[grade]) return GRADE_COLORS[grade];
  
  // Hash grade string to pick a color
  let hash = 0;
  for (let i = 0; i < grade.length; i++) {
    hash = grade.charCodeAt(i) + ((hash << 5) - hash);
  }
  const palettes = [
    { bg: 'bg-violet-50', text: 'text-violet-800', border: 'border-violet-300', ring: 'ring-violet-500' },
    { bg: 'bg-fuchsia-50', text: 'text-fuchsia-800', border: 'border-fuchsia-300', ring: 'ring-fuchsia-500' },
    { bg: 'bg-cyan-50', text: 'text-cyan-800', border: 'border-cyan-300', ring: 'ring-cyan-500' },
    { bg: 'bg-lime-50', text: 'text-lime-800', border: 'border-lime-300', ring: 'ring-lime-500' },
    { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-300', ring: 'ring-orange-500' },
  ];
  return palettes[Math.abs(hash) % palettes.length];
}
