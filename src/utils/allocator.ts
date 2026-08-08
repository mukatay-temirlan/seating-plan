import {
  RawStudent,
  AllocatedStudent,
  Desk,
  Classroom,
  DeskColumn,
  SeatSide,
} from '../types';

/**
 * Divide raw students into classrooms based on 3-column layout constraints
 * - Left column: 4 desks (8 seats)
 * - Middle column: 5 desks (10 seats)
 * - Right column: 4 desks (8 seats)
 * Total capacity per classroom: 26 students
 * Constraint: Students of the same grade CANNOT sit together at the same desk.
 */
export function allocateStudentsToClassrooms(
  rawStudents: RawStudent[],
  roomPrefix = 'Room',
  variants: [string, string] = ['Variant A', 'Variant B']
): Classroom[] {
  if (rawStudents.length === 0) return [];

  // Clone and sanitize raw students
  const studentPool: RawStudent[] = rawStudents.map((s) => ({
    ...s,
    grade: s.grade.trim() || 'Unassigned',
    name: s.name.trim() || 'Unknown Student',
    studentId: s.studentId.trim() || 'N/A',
  }));

  // Map to store remaining students grouped by grade
  const gradeMap: Map<string, RawStudent[]> = new Map();
  studentPool.forEach((s) => {
    if (!gradeMap.has(s.grade)) {
      gradeMap.set(s.grade, []);
    }
    gradeMap.get(s.grade)!.push(s);
  });

  // Calculate number of classrooms needed (capacity 26 per classroom)
  const totalStudents = studentPool.length;
  const roomCount = Math.max(1, Math.ceil(totalStudents / 26));

  const classrooms: Classroom[] = [];

  // Order of filling desks in classroom:
  // Left 1..4, Middle 1..5, Right 1..4
  const deskSlots: { column: DeskColumn; deskNumber: number }[] = [];
  for (let i = 1; i <= 4; i++) deskSlots.push({ column: 'left', deskNumber: i });
  for (let i = 1; i <= 5; i++) deskSlots.push({ column: 'middle', deskNumber: i });
  for (let i = 1; i <= 4; i++) deskSlots.push({ column: 'right', deskNumber: i });

  for (let r = 0; r < roomCount; r++) {
    const roomId = `room-${r + 1}`;
    const roomName = `${roomPrefix} ${101 + r}`;

    const leftColumn: Desk[] = Array.from({ length: 4 }, (_, i) => ({
      id: `left-${i + 1}`,
      column: 'left',
      deskNumber: i + 1,
      leftSeat: null,
      rightSeat: null,
      hasConflict: false,
    }));

    const middleColumn: Desk[] = Array.from({ length: 5 }, (_, i) => ({
      id: `middle-${i + 1}`,
      column: 'middle',
      deskNumber: i + 1,
      leftSeat: null,
      rightSeat: null,
      hasConflict: false,
    }));

    const rightColumn: Desk[] = Array.from({ length: 4 }, (_, i) => ({
      id: `right-${i + 1}`,
      column: 'right',
      deskNumber: i + 1,
      leftSeat: null,
      rightSeat: null,
      hasConflict: false,
    }));

    const roomDesksMap = {
      left: leftColumn,
      middle: middleColumn,
      right: rightColumn,
    };

    const roomAllocations: AllocatedStudent[] = [];
    const roomGradeCounts: Record<string, number> = {};
    let roomConflicts = 0;

    // Fill the 13 desks for this classroom
    for (let slotIndex = 0; slotIndex < deskSlots.length; slotIndex++) {
      const slot = deskSlots[slotIndex];
      const targetDesk = roomDesksMap[slot.column][slot.deskNumber - 1];

      // Check if we still have students left
      let totalRemainingInPool = 0;
      gradeMap.forEach((arr) => (totalRemainingInPool += arr.length));
      if (totalRemainingInPool === 0) break;

      // Pick student 1 (Left seat) from largest available grade group
      const student1 = pickStudentFromLargestGroup(gradeMap);
      if (!student1) break;

      // Determine variant for Left seat (alternate based on desk index)
      const isEvenDesk = slotIndex % 2 === 0;
      const leftVariant = isEvenDesk ? variants[0] : variants[1];
      const rightVariant = isEvenDesk ? variants[1] : variants[0];

      const colCode = slot.column === 'left' ? 'L' : slot.column === 'middle' ? 'M' : 'R';

      const leftAllocated: AllocatedStudent = {
        id: student1.id,
        name: student1.name,
        grade: student1.grade,
        studentId: student1.studentId,
        roomId,
        roomName,
        column: slot.column,
        deskNumber: slot.deskNumber,
        seatSide: 'L',
        variant: leftVariant,
        seatingId: `${roomName} • ${colCode}${slot.deskNumber}-L`,
      };

      targetDesk.leftSeat = leftAllocated;
      roomAllocations.push(leftAllocated);
      roomGradeCounts[student1.grade] = (roomGradeCounts[student1.grade] || 0) + 1;

      // Pick student 2 (Right seat) from largest group EXCEPT student1's grade if possible
      totalRemainingInPool = 0;
      gradeMap.forEach((arr) => (totalRemainingInPool += arr.length));

      if (totalRemainingInPool > 0) {
        const student2 = pickStudentFromLargestGroup(gradeMap, student1.grade);

        let finalStudent2: RawStudent | null = student2;
        let forcedSameGrade = false;

        // If no other grade group is available, we take from student1's grade as fallback
        if (!finalStudent2) {
          finalStudent2 = pickStudentFromLargestGroup(gradeMap); // Fallback
          if (finalStudent2 && finalStudent2.grade === student1.grade) {
            forcedSameGrade = true;
          }
        }

        if (finalStudent2) {
          const rightAllocated: AllocatedStudent = {
            id: finalStudent2.id,
            name: finalStudent2.name,
            grade: finalStudent2.grade,
            studentId: finalStudent2.studentId,
            roomId,
            roomName,
            column: slot.column,
            deskNumber: slot.deskNumber,
            seatSide: 'R',
            variant: rightVariant,
            seatingId: `${roomName} • ${colCode}${slot.deskNumber}-R`,
          };

          targetDesk.rightSeat = rightAllocated;
          roomAllocations.push(rightAllocated);
          roomGradeCounts[finalStudent2.grade] = (roomGradeCounts[finalStudent2.grade] || 0) + 1;

          if (forcedSameGrade || finalStudent2.grade === student1.grade) {
            targetDesk.hasConflict = true;
            roomConflicts++;
          }
        }
      }
    }

    classrooms.push({
      id: roomId,
      name: roomName,
      leftColumn,
      middleColumn,
      rightColumn,
      totalCapacity: 26,
      seatedCount: roomAllocations.length,
      gradeCounts: roomGradeCounts,
      allAllocations: roomAllocations,
      conflictsCount: roomConflicts,
    });
  }

  return classrooms;
}

/**
 * Helper to pick and remove a student from the largest available grade group in gradeMap.
 * Optionally excludes a specific grade group to enforce grade separation.
 */
function pickStudentFromLargestGroup(
  gradeMap: Map<string, RawStudent[]>,
  excludeGrade?: string
): RawStudent | null {
  let bestGrade: string | null = null;
  let maxCount = -1;

  gradeMap.forEach((students, grade) => {
    if (students.length > 0 && grade !== excludeGrade) {
      if (students.length > maxCount) {
        maxCount = students.length;
        bestGrade = grade;
      }
    }
  });

  if (!bestGrade) return null;

  const list = gradeMap.get(bestGrade)!;
  const pickedStudent = list.shift()!;
  if (list.length === 0) {
    gradeMap.delete(bestGrade);
  }
  return pickedStudent;
}

/**
 * Parses CSV or Tab-Delimited text into raw student records
 */
export function parseStudentText(text: string): RawStudent[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
  if (lines.length === 0) return [];

  const results: RawStudent[] = [];

  // Check if first line contains header
  const firstLine = lines[0].toLowerCase();
  const hasHeader =
    firstLine.includes('name') ||
    firstLine.includes('class') ||
    firstLine.includes('grade') ||
    firstLine.includes('id');

  const startIdx = hasHeader ? 1 : 0;

  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i];
    // Split by comma, tab, or semicolon
    let parts: string[] = [];
    if (line.includes('\t')) {
      parts = line.split('\t');
    } else if (line.includes(';')) {
      parts = line.split(';');
    } else {
      parts = line.split(',');
    }

    parts = parts.map((p) => p.replace(/^["']|["']$/g, '').trim());

    if (parts.length >= 2) {
      let name = parts[0];
      let grade = parts[1];
      let studentId = parts[2] || `STU-${1000 + i}`;

      // Smart column detection if 3 items
      if (parts.length >= 3) {
        // Check if part 0 looks like an ID
        if (/^\d+$|^STU/i.test(parts[0]) && !/^\d+$|^STU/i.test(parts[1])) {
          studentId = parts[0];
          name = parts[1];
          grade = parts[2];
        }
      }

      if (name && grade) {
        results.push({
          id: `uploaded-${i}-${Date.now()}`,
          name,
          grade,
          studentId,
        });
      }
    } else if (parts.length === 1 && parts[0].length > 0) {
      // Single line text: assume "John Doe 10A STU-101"
      const tokens = parts[0].split(/\s+/);
      if (tokens.length >= 2) {
        const gradeCandidate = tokens[tokens.length - 1];
        const nameCandidate = tokens.slice(0, tokens.length - 1).join(' ');
        results.push({
          id: `uploaded-${i}-${Date.now()}`,
          name: nameCandidate,
          grade: gradeCandidate,
          studentId: `STU-${1000 + i}`,
        });
      }
    }
  }

  return results;
}
