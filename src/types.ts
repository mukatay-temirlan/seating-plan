export interface RawStudent {
  id: string;
  name: string;
  grade: string; // e.g. "9A", "Grade 10", "11B"
  studentId: string;
}

export type DeskColumn = 'left' | 'middle' | 'right';
export type SeatSide = 'L' | 'R'; // L = Left seat, R = Right seat

export interface AllocatedStudent {
  id: string;
  name: string;
  grade: string; // class/grade
  studentId: string;
  roomId: string;
  roomName: string;
  column: DeskColumn;
  deskNumber: number; // 1..4 for left/right, 1..5 for middle
  seatSide: SeatSide; // L or R
  variant: string; // "Variant A" | "Variant B"
  seatingId: string; // e.g., "R101-L1-A"
}

export interface Desk {
  id: string; // e.g., "left-1"
  column: DeskColumn;
  deskNumber: number; // 1-based index within the column
  leftSeat: AllocatedStudent | null;
  rightSeat: AllocatedStudent | null;
  hasConflict: boolean; // True if leftSeat and rightSeat belong to the same grade
}

export interface Classroom {
  id: string;
  name: string;
  leftColumn: Desk[]; // 4 desks
  middleColumn: Desk[]; // 5 desks
  rightColumn: Desk[]; // 4 desks
  totalCapacity: number; // 13 desks * 2 = 26 seats
  seatedCount: number;
  gradeCounts: Record<string, number>; // Grade -> student count
  allAllocations: AllocatedStudent[];
  conflictsCount: number;
}

export interface AllocationConfig {
  roomPrefix: string;
  variants: string[]; // e.g. ["Variant A", "Variant B"]
  studentsPerDesk: number; // 2
  desksLeft: number; // 4
  desksMiddle: number; // 5
  desksRight: number; // 4
}
