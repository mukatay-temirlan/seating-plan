import React, { useState } from 'react';
import { Classroom, Desk, AllocatedStudent } from '../types';
import { getGradeStyle } from '../data/sampleStudents';
import {
  Printer,
  CheckCircle2,
  AlertTriangle,
  ArrowUpDown,
  BookOpen,
  Users,
  Info,
  Check,
} from 'lucide-react';

interface SeatingMapViewProps {
  classrooms: Classroom[];
  onOpenPrint: () => void;
  onSwapSeats: (
    student1: AllocatedStudent,
    student2: AllocatedStudent
  ) => void;
}

export const SeatingMapView: React.FC<SeatingMapViewProps> = ({
  classrooms,
  onOpenPrint,
  onSwapSeats,
}) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    classrooms[0]?.id || ''
  );
  const [swapSource, setSwapSource] = useState<AllocatedStudent | null>(null);

  const currentRoom =
    classrooms.find((c) => c.id === selectedRoomId) || classrooms[0];

  if (!currentRoom) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-500 font-medium">No classroom data available. Please upload students first.</p>
      </div>
    );
  }

  const handleSeatClick = (student: AllocatedStudent | null) => {
    if (!student) return;

    if (!swapSource) {
      setSwapSource(student);
    } else if (swapSource.id === student.id) {
      setSwapSource(null); // Deselect
    } else {
      // Execute swap
      onSwapSeats(swapSource, student);
      setSwapSource(null);
    }
  };

  // Calculate total variants count for current room
  let variantACount = 0;
  let variantBCount = 0;
  currentRoom.allAllocations.forEach((s) => {
    if (s.variant.includes('A') || s.variant.includes('1')) variantACount++;
    else variantBCount++;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Page Header & Room Switcher Tabs */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-full border border-indigo-200">
                Page 2
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                Visual Classroom Seating Map (3 Columns)
              </h2>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Left Column (4 desks) • Middle Column (5 desks) • Right Column (4 desks)
            </p>
          </div>

          <div className="flex items-center gap-3">
            {swapSource && (
              <button
                onClick={() => setSwapSource(null)}
                className="px-3 py-1.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors"
              >
                Cancel Swap
              </button>
            )}

            <button
              onClick={onOpenPrint}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Page 2 (Visual Map)</span>
            </button>
          </div>
        </div>

        {/* Room Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex-shrink-0">
            Select Classroom:
          </span>
          {classrooms.map((room) => {
            const isSelected = room.id === currentRoom.id;
            return (
              <button
                key={room.id}
                onClick={() => {
                  setSelectedRoomId(room.id);
                  setSwapSource(null);
                }}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border transition-all flex-shrink-0 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-indigo-400" />
                <span>{room.name}</span>
                <span
                  className={`px-1.5 py-0.2 text-[10px] rounded ${
                    isSelected
                      ? 'bg-indigo-500/30 text-indigo-200'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {room.seatedCount} students
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Classroom Seating Canvas */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-8 text-white relative">
        {/* Swap Mode Indicator Banner */}
        {swapSource && (
          <div className="sticky top-16 z-20 bg-amber-500 text-slate-950 px-4 py-2.5 rounded-xl shadow-lg flex items-center justify-between text-xs font-bold animate-pulse">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4" />
              <span>
                SWAP MODE: Currently selected <u>{swapSource.name}</u> ({swapSource.seatingId}). Click any other student to swap!
              </span>
            </div>
            <button
              onClick={() => setSwapSource(null)}
              className="bg-slate-950 text-amber-400 px-2.5 py-1 rounded-lg text-[11px]"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Front of Classroom Header */}
        <div className="relative border-2 border-indigo-500/40 bg-indigo-950/40 rounded-2xl py-3 px-6 text-center space-y-1">
          <div className="text-xs font-bold uppercase tracking-widest text-indigo-300 flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            FRONT OF CLASSROOM • TEACHER DESK & BLACKBOARD
          </div>
          <p className="text-[11px] text-slate-400">
            Students face towards this front board during the exam.
          </p>
        </div>

        {/* 3-Column Desk Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Column 1: Left Column (4 Desks) */}
          <div className="space-y-4">
            <div className="bg-slate-800/80 px-4 py-2 rounded-xl text-center border border-slate-700">
              <h3 className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                LEFT COLUMN (4 DESKS • 8 SEATS)
              </h3>
            </div>
            <div className="space-y-4">
              {currentRoom.leftColumn.map((desk) => (
                <DeskCard
                  key={desk.id}
                  desk={desk}
                  swapSource={swapSource}
                  onSeatClick={handleSeatClick}
                />
              ))}
            </div>
          </div>

          {/* Column 2: Middle Column (5 Desks) */}
          <div className="space-y-4">
            <div className="bg-indigo-950/80 px-4 py-2 rounded-xl text-center border border-indigo-800">
              <h3 className="text-xs font-bold tracking-wider text-indigo-200 uppercase">
                MIDDLE COLUMN (5 DESKS • 10 SEATS)
              </h3>
            </div>
            <div className="space-y-4">
              {currentRoom.middleColumn.map((desk) => (
                <DeskCard
                  key={desk.id}
                  desk={desk}
                  swapSource={swapSource}
                  onSeatClick={handleSeatClick}
                />
              ))}
            </div>
          </div>

          {/* Column 3: Right Column (4 Desks) */}
          <div className="space-y-4">
            <div className="bg-slate-800/80 px-4 py-2 rounded-xl text-center border border-slate-700">
              <h3 className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                RIGHT COLUMN (4 DESKS • 8 SEATS)
              </h3>
            </div>
            <div className="space-y-4">
              {currentRoom.rightColumn.map((desk) => (
                <DeskCard
                  key={desk.id}
                  desk={desk}
                  swapSource={swapSource}
                  onSeatClick={handleSeatClick}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Back of Classroom Divider */}
        <div className="border-t border-slate-800 pt-3 text-center text-xs text-slate-500 uppercase tracking-widest font-semibold">
          BACK OF CLASSROOM • ENTRANCE DOOR
        </div>
      </div>

      {/* CRITICAL USER REQUIREMENT: BOTTOM OF PAGE 2 GRADE COUNT SUMMARY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-100 text-amber-800 rounded-full border border-amber-200">
                Exam Material Prep Summary
              </span>
              <h3 className="text-lg font-bold text-slate-900">
                Student Counts by Grade ({currentRoom.name})
              </h3>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Required for proctors to prepare exact numbers of exam papers and question booklets per grade.
            </p>
          </div>

          <div className="bg-slate-100 px-4 py-2 rounded-xl text-right">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Classroom Capacity
            </span>
            <span className="text-base font-extrabold text-slate-900">
              {currentRoom.seatedCount} / {currentRoom.totalCapacity} Students
            </span>
          </div>
        </div>

        {/* Grade Count Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Object.entries(currentRoom.gradeCounts).map(([grade, rawCount]) => {
            const count = Number(rawCount);
            const style = getGradeStyle(grade);
            const percentage = Math.round((count / currentRoom.seatedCount) * 100) || 0;

            return (
              <div
                key={grade}
                className={`p-4 rounded-2xl border flex flex-col justify-between space-y-2 shadow-sm ${style.bg} ${style.border}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-extrabold ${style.text}`}>
                      Class {grade}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">
                      {percentage}%
                    </span>
                  </div>
                  <div className="text-2xl font-black text-slate-900 mt-1">
                    {count}{' '}
                    <span className="text-xs font-semibold text-slate-600">
                      {count === 1 ? 'student' : 'students'}
                    </span>
                  </div>
                </div>

                {/* Visual Progress Bar */}
                <div className="w-full bg-slate-200/80 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Material Preparation Checklist Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-100 text-amber-800 font-bold rounded-xl border border-amber-200">
              Var A
            </div>
            <div>
              <span className="font-bold text-slate-900 text-sm block">
                {variantACount} Question Papers
              </span>
              <span className="text-slate-500 text-[11px]">Assigned to Variant A seats</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-100 text-indigo-800 font-bold rounded-xl border border-indigo-200">
              Var B
            </div>
            <div>
              <span className="font-bold text-slate-900 text-sm block">
                {variantBCount} Question Papers
              </span>
              <span className="text-slate-500 text-[11px]">Assigned to Variant B seats</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-800 font-bold rounded-xl border border-emerald-200">
              Check
            </div>
            <div>
              <span className="font-bold text-slate-900 text-sm block">
                Grade Rule Status
              </span>
              <span className="text-slate-500 text-[11px]">
                {currentRoom.conflictsCount === 0
                  ? '✓ 100% Grade separation compliant'
                  : `⚠️ ${currentRoom.conflictsCount} same-grade desk(s)`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Internal Component: Individual Desk Render Component */
interface DeskCardProps {
  desk: Desk;
  swapSource: AllocatedStudent | null;
  onSeatClick: (student: AllocatedStudent | null) => void;
}

const DeskCard: React.FC<DeskCardProps> = ({ desk, swapSource, onSeatClick }) => {
  const colCode = desk.column === 'left' ? 'L' : desk.column === 'middle' ? 'M' : 'R';

  return (
    <div
      className={`bg-slate-800/90 rounded-2xl p-3 border transition-all shadow-md ${
        desk.hasConflict
          ? 'border-amber-500/80 bg-amber-950/20'
          : 'border-slate-700/80 hover:border-slate-600'
      }`}
    >
      {/* Desk Top Bar */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-700/60 text-[11px]">
        <div className="flex items-center gap-1.5 font-bold text-slate-300">
          <span className="px-2 py-0.5 bg-slate-700 text-slate-200 rounded-md font-mono">
            Desk {colCode}{desk.deskNumber}
          </span>
          <span className="text-[10px] text-slate-400">2 Seats</span>
        </div>

        {desk.leftSeat && desk.rightSeat && (
          <div>
            {!desk.hasConflict ? (
              <span
                className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/60"
                title="Grade Separation Respected"
              >
                <CheckCircle2 className="w-3 h-3" /> Diff Grades ✓
              </span>
            ) : (
              <span
                className="flex items-center gap-1 text-[10px] font-semibold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-700"
                title="Same grade sitting at desk"
              >
                <AlertTriangle className="w-3 h-3 text-amber-400" /> Same Grade ⚠️
              </span>
            )}
          </div>
        )}
      </div>

      {/* Desk Seats (Left & Right) */}
      <div className="grid grid-cols-2 gap-2">
        <SeatBox
          seat={desk.leftSeat}
          side="L"
          swapSource={swapSource}
          onSeatClick={onSeatClick}
        />
        <SeatBox
          seat={desk.rightSeat}
          side="R"
          swapSource={swapSource}
          onSeatClick={onSeatClick}
        />
      </div>
    </div>
  );
};

/* Seat Box Component */
interface SeatBoxProps {
  seat: AllocatedStudent | null;
  side: 'L' | 'R';
  swapSource: AllocatedStudent | null;
  onSeatClick: (student: AllocatedStudent | null) => void;
}

const SeatBox: React.FC<SeatBoxProps> = ({ seat, side, swapSource, onSeatClick }) => {
  if (!seat) {
    return (
      <div className="border border-dashed border-slate-700 bg-slate-900/50 rounded-xl p-2 text-center text-[10px] text-slate-500 h-20 flex flex-col items-center justify-center">
        <span>Seat {side}</span>
        <span className="italic">(Empty)</span>
      </div>
    );
  }

  const isSwapTarget = swapSource?.id === seat.id;
  const gradeStyle = getGradeStyle(seat.grade);

  return (
    <div
      onClick={() => onSeatClick(seat)}
      className={`rounded-xl p-2.5 transition-all cursor-pointer border flex flex-col justify-between h-22 relative group ${
        isSwapTarget
          ? 'bg-amber-400 text-slate-950 border-amber-300 ring-2 ring-amber-400 scale-[1.03] shadow-lg'
          : 'bg-slate-900/90 text-slate-100 border-slate-700/80 hover:border-indigo-500/80 hover:bg-slate-900'
      }`}
    >
      {/* Top row: Grade pill & Variant */}
      <div className="flex items-center justify-between gap-1">
        <span
          className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded border ${gradeStyle.bg} ${gradeStyle.text} ${gradeStyle.border}`}
        >
          {seat.grade}
        </span>

        <span
          className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${
            seat.variant.includes('A') || seat.variant.includes('1')
              ? 'bg-amber-950/80 text-amber-300 border-amber-700'
              : 'bg-indigo-950/80 text-indigo-300 border-indigo-700'
          }`}
        >
          {seat.variant.replace('Variant ', 'Var ')}
        </span>
      </div>

      {/* Middle: Student Name */}
      <div className="my-1">
        <p className="text-xs font-bold leading-tight line-clamp-1 group-hover:text-indigo-300 transition-colors">
          {seat.name}
        </p>
        <p className="text-[10px] font-mono text-slate-400">{seat.studentId}</p>
      </div>

      {/* Bottom: Seat ID tag */}
      <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono border-t border-slate-800/80 pt-1">
        <span>Seat {side}</span>
        <span className="text-indigo-400 font-bold">{seat.seatingId.split('•')[1]?.trim()}</span>
      </div>

      {isSwapTarget && (
        <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-950 p-1 rounded-full shadow">
          <Check className="w-3 h-3" />
        </span>
      )}
    </div>
  );
};
