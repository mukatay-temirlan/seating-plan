import { useState, useMemo } from 'react';
import { RawStudent, AllocatedStudent, Classroom } from './types';
import { SAMPLE_STUDENTS } from './data/sampleStudents';
import { allocateStudentsToClassrooms } from './utils/allocator';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { StudentListView } from './components/StudentListView';
import { SeatingMapView } from './components/SeatingMapView';
import { PrintView } from './components/PrintView';

export default function App() {
  const [rawStudents, setRawStudents] = useState<RawStudent[]>(SAMPLE_STUDENTS);
  const [roomPrefix, setRoomPrefix] = useState('Room');
  const [variantA, setVariantA] = useState('Variant A');
  const [variantB, setVariantB] = useState('Variant B');
  const [activeTab, setActiveTab] = useState<'list' | 'map' | 'input'>('map');
  const [isPrintOpen, setIsPrintOpen] = useState(false);

  // Custom manual swap overrides state if user swaps two seats manually
  const [customClassrooms, setCustomClassrooms] = useState<Classroom[] | null>(null);

  // Compute default classrooms from raw students
  const computedClassrooms = useMemo(() => {
    return allocateStudentsToClassrooms(rawStudents, roomPrefix, [variantA, variantB]);
  }, [rawStudents, roomPrefix, variantA, variantB]);

  // Use customClassrooms if manual swaps occurred, otherwise computed
  const classrooms = customClassrooms || computedClassrooms;

  // Whenever rawStudents or settings change, reset customClassrooms
  const handleSetRawStudents = (students: RawStudent[]) => {
    setRawStudents(students);
    setCustomClassrooms(null);
  };

  const handleLoadSample = () => {
    setRawStudents(SAMPLE_STUDENTS);
    setCustomClassrooms(null);
  };

  // Execute manual seat swap between 2 allocated students
  const handleSwapSeats = (s1: AllocatedStudent, s2: AllocatedStudent) => {
    // Clone classrooms deeply to preserve state
    const newRooms: Classroom[] = JSON.parse(JSON.stringify(classrooms));

    // Find student 1 and student 2 in the deep copy
    let ref1: AllocatedStudent | null = null;
    let ref2: AllocatedStudent | null = null;

    newRooms.forEach((room) => {
      room.allAllocations.forEach((alloc) => {
        if (alloc.id === s1.id && alloc.seatingId === s1.seatingId) ref1 = alloc;
        if (alloc.id === s2.id && alloc.seatingId === s2.seatingId) ref2 = alloc;
      });
    });

    if (ref1 && ref2) {
      // Swap core student details (name, grade, studentId, id) while preserving seat position, variant, seatingId, room
      const tempId = (ref1 as AllocatedStudent).id;
      const tempName = (ref1 as AllocatedStudent).name;
      const tempGrade = (ref1 as AllocatedStudent).grade;
      const tempStudentId = (ref1 as AllocatedStudent).studentId;

      (ref1 as AllocatedStudent).id = (ref2 as AllocatedStudent).id;
      (ref1 as AllocatedStudent).name = (ref2 as AllocatedStudent).name;
      (ref1 as AllocatedStudent).grade = (ref2 as AllocatedStudent).grade;
      (ref1 as AllocatedStudent).studentId = (ref2 as AllocatedStudent).studentId;

      (ref2 as AllocatedStudent).id = tempId;
      (ref2 as AllocatedStudent).name = tempName;
      (ref2 as AllocatedStudent).grade = tempGrade;
      (ref2 as AllocatedStudent).studentId = tempStudentId;

      // Also update desk seat representations
      newRooms.forEach((room) => {
        const allDesks = [...room.leftColumn, ...room.middleColumn, ...room.rightColumn];
        allDesks.forEach((desk) => {
          if (desk.leftSeat && desk.leftSeat.seatingId === s1.seatingId) {
            desk.leftSeat.id = (ref1 as AllocatedStudent).id;
            desk.leftSeat.name = (ref1 as AllocatedStudent).name;
            desk.leftSeat.grade = (ref1 as AllocatedStudent).grade;
            desk.leftSeat.studentId = (ref1 as AllocatedStudent).studentId;
          } else if (desk.leftSeat && desk.leftSeat.seatingId === s2.seatingId) {
            desk.leftSeat.id = (ref2 as AllocatedStudent).id;
            desk.leftSeat.name = (ref2 as AllocatedStudent).name;
            desk.leftSeat.grade = (ref2 as AllocatedStudent).grade;
            desk.leftSeat.studentId = (ref2 as AllocatedStudent).studentId;
          }

          if (desk.rightSeat && desk.rightSeat.seatingId === s1.seatingId) {
            desk.rightSeat.id = (ref1 as AllocatedStudent).id;
            desk.rightSeat.name = (ref1 as AllocatedStudent).name;
            desk.rightSeat.grade = (ref1 as AllocatedStudent).grade;
            desk.rightSeat.studentId = (ref1 as AllocatedStudent).studentId;
          } else if (desk.rightSeat && desk.rightSeat.seatingId === s2.seatingId) {
            desk.rightSeat.id = (ref2 as AllocatedStudent).id;
            desk.rightSeat.name = (ref2 as AllocatedStudent).name;
            desk.rightSeat.grade = (ref2 as AllocatedStudent).grade;
            desk.rightSeat.studentId = (ref2 as AllocatedStudent).studentId;
          }

          // Re-evaluate conflict on desk
          if (desk.leftSeat && desk.rightSeat) {
            desk.hasConflict = desk.leftSeat.grade === desk.rightSeat.grade;
          }
        });

        // Re-evaluate grade counts for room
        const gradeCounts: Record<string, number> = {};
        let conflicts = 0;
        room.allAllocations.forEach((alloc) => {
          gradeCounts[alloc.grade] = (gradeCounts[alloc.grade] || 0) + 1;
        });

        [...room.leftColumn, ...room.middleColumn, ...room.rightColumn].forEach((d) => {
          if (d.hasConflict) conflicts++;
        });

        room.gradeCounts = gradeCounts;
        room.conflictsCount = conflicts;
      });

      setCustomClassrooms(newRooms);
    }
  };

  // CSV Export
  const handleExportCSV = () => {
    const allAllocations = classrooms.flatMap((c) => c.allAllocations);
    if (allAllocations.length === 0) return;

    let csvContent = 'Full Name,Class,Student ID,Variant,Seating ID,Room\n';

    allAllocations.forEach((s) => {
      const safeName = `"${s.name.replace(/"/g, '""')}"`;
      const safeGrade = `"${s.grade.replace(/"/g, '""')}"`;
      const safeId = `"${s.studentId.replace(/"/g, '""')}"`;
      const safeVariant = `"${s.variant.replace(/"/g, '""')}"`;
      const safeSeatingId = `"${s.seatingId.replace(/"/g, '""')}"`;
      const safeRoom = `"${s.roomName.replace(/"/g, '""')}"`;

      csvContent += `${safeName},${safeGrade},${safeId},${safeVariant},${safeSeatingId},${safeRoom}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `exam_seating_allocation_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Overall stats
  const totalStudents = rawStudents.length;
  const totalRooms = classrooms.length;
  const totalConflicts = classrooms.reduce((acc, c) => acc + c.conflictsCount, 0);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans antialiased">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLoadSample={handleLoadSample}
        onOpenPrint={() => setIsPrintOpen(true)}
        onExportCSV={handleExportCSV}
        totalStudents={totalStudents}
        totalRooms={totalRooms}
        conflictsCount={totalConflicts}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        {activeTab === 'input' && (
          <InputSection
            rawStudents={rawStudents}
            setRawStudents={handleSetRawStudents}
            roomPrefix={roomPrefix}
            setRoomPrefix={(p) => {
              setRoomPrefix(p);
              setCustomClassrooms(null);
            }}
            variantA={variantA}
            setVariantA={(v) => {
              setVariantA(v);
              setCustomClassrooms(null);
            }}
            variantB={variantB}
            setVariantB={(v) => {
              setVariantB(v);
              setCustomClassrooms(null);
            }}
            onLoadSample={handleLoadSample}
            onProceedToMap={() => setActiveTab('map')}
          />
        )}

        {activeTab === 'list' && (
          <StudentListView
            classrooms={classrooms}
            onOpenPrint={() => setIsPrintOpen(true)}
            onExportCSV={handleExportCSV}
          />
        )}

        {activeTab === 'map' && (
          <SeatingMapView
            classrooms={classrooms}
            onOpenPrint={() => setIsPrintOpen(true)}
            onSwapSeats={handleSwapSeats}
          />
        )}
      </main>

      {/* Printable Document Modal / View */}
      {isPrintOpen && (
        <PrintView classrooms={classrooms} onClose={() => setIsPrintOpen(false)} />
      )}
    </div>
  );
}
