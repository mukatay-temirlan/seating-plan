import React from 'react';
import { Classroom, Desk } from '../types';
import { X, Printer } from 'lucide-react';

interface PrintViewProps {
  classrooms: Classroom[];
  onClose: () => void;
}

interface PrintDeskCardProps {
  desk: Desk;
  colCode: string;
}

export const PrintView: React.FC<PrintViewProps> = ({ classrooms, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md overflow-y-auto p-4 sm:p-8">
      {/* Top Floating Control Bar */}
      <div className="max-w-5xl mx-auto mb-6 bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 shadow-2xl flex items-center justify-between sticky top-4 z-50 print:hidden">
        <div className="flex items-center gap-2">
          <Printer className="w-5 h-5 text-indigo-400" />
          <span className="text-sm font-bold">Print Preview Mode</span>
          <span className="text-xs text-slate-400">
            ({classrooms.length} Classroom Package)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Now / Save as PDF</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
            title="Close Preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Printable Paper Document Container */}
      <div className="max-w-5xl mx-auto space-y-12 bg-white text-slate-950 p-8 sm:p-12 rounded-3xl shadow-2xl border border-slate-200 print:p-0 print:border-none print:shadow-none print:max-w-none print:bg-transparent">
        {classrooms.map((room, roomIdx) => (
          <div key={room.id} className="space-y-12 page-break-after">
            {/* PAGE 1: STUDENT ATTENDANCE & SIGNATURE LIST */}
            <div className="space-y-6 pt-4 border-b-2 border-slate-900 pb-12 print:pt-0">
              {/* Header */}
              <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
                    OFFICIAL EXAM ATTENDANCE LIST
                  </h1>
                  <p className="text-xs font-bold text-slate-700 mt-1">
                    Classroom: <strong className="text-indigo-900">{room.name}</strong> • Capacity: {room.seatedCount} / 26 Students
                  </p>
                </div>

                <div className="text-right text-xs space-y-1 font-mono">
                  <p><strong>Page 1 of 2</strong></p>
                  <p>Date: ________________</p>
                  <p>Exam Code: ___________</p>
                </div>
              </div>

              {/* Attendance Table */}
              <table className="w-full text-left text-xs border-collapse border border-slate-900">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 font-bold uppercase tracking-wider border-b-2 border-slate-900">
                    <th className="p-2 border border-slate-900 w-8 text-center">#</th>
                    <th className="p-2 border border-slate-900">A. Full Name</th>
                    <th className="p-2 border border-slate-900 w-20 text-center">Class</th>
                    <th className="p-2 border border-slate-900 w-28 text-center">Student ID</th>
                    <th className="p-2 border border-slate-900 w-24 text-center">Variant</th>
                    <th className="p-2 border border-slate-900 w-32 text-center">Seating ID</th>
                    <th className="p-2 border border-slate-900 w-40 text-center">Signature</th>
                  </tr>
                </thead>
                <tbody>
                  {room.allAllocations.map((student, sIdx) => (
                    <tr key={student.id} className="border-b border-slate-300">
                      <td className="p-2 border border-slate-400 text-center font-mono">{sIdx + 1}</td>
                      <td className="p-2 border border-slate-400 font-bold text-slate-900">{student.name}</td>
                      <td className="p-2 border border-slate-400 text-center font-semibold">{student.grade}</td>
                      <td className="p-2 border border-slate-400 text-center font-mono">{student.studentId}</td>
                      <td className="p-2 border border-slate-400 text-center font-bold">{student.variant}</td>
                      <td className="p-2 border border-slate-400 text-center font-mono font-bold bg-slate-50">{student.seatingId}</td>
                      <td className="p-2 border border-slate-400 text-center text-[10px] text-slate-400 italic">
                        _____________________
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Invigilator Sign-Off Footer */}
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-300 text-xs">
                <div>
                  <p className="font-bold">Chief Invigilator Name: __________________________</p>
                  <p className="mt-4">Signature: _________________________________________</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">Total Present: ______ / {room.seatedCount}</p>
                  <p className="mt-4">Total Absent: ______</p>
                </div>
              </div>
            </div>

            {/* PAGE 2: VISUAL SEATING MAP & GRADE BREAKDOWN SUMMARY */}
            <div className="space-y-8 pt-4 pb-8 border-b-4 border-slate-900">
              {/* Header */}
              <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
                    CLASSROOM SEATING MAP (3 COLUMNS)
                  </h1>
                  <p className="text-xs font-bold text-slate-700 mt-1">
                    Classroom: <strong className="text-indigo-900">{room.name}</strong> • Left (4 Desks) | Middle (5 Desks) | Right (4 Desks)
                  </p>
                </div>

                <div className="text-right text-xs space-y-1 font-mono">
                  <p><strong>Page 2 of 2</strong></p>
                  <p>Room Capacity: {room.seatedCount} / 26</p>
                </div>
              </div>

              {/* Blackboard Banner */}
              <div className="border-2 border-slate-900 bg-slate-100 py-2.5 text-center text-xs font-extrabold uppercase tracking-widest text-slate-900 rounded-lg">
                FRONT OF CLASSROOM • BOARD & TEACHER DESK
              </div>

              {/* 3 Column Layout Print Grid */}
              <div className="grid grid-cols-3 gap-4 items-start text-xs">
                {/* Left Column */}
                <div className="space-y-2 border p-2 rounded-lg bg-slate-50 border-slate-300">
                  <h3 className="font-bold text-center border-b pb-1 text-[11px] uppercase">Left Column (4 Desks)</h3>
                  <div className="space-y-2">
                    {room.leftColumn.map((desk) => (
                      <PrintDeskCard key={desk.id} desk={desk} colCode="L" />
                    ))}
                  </div>
                </div>

                {/* Middle Column */}
                <div className="space-y-2 border p-2 rounded-lg bg-slate-50 border-slate-300">
                  <h3 className="font-bold text-center border-b pb-1 text-[11px] uppercase">Middle Column (5 Desks)</h3>
                  <div className="space-y-2">
                    {room.middleColumn.map((desk) => (
                      <PrintDeskCard key={desk.id} desk={desk} colCode="M" />
                    ))}
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-2 border p-2 rounded-lg bg-slate-50 border-slate-300">
                  <h3 className="font-bold text-center border-b pb-1 text-[11px] uppercase">Right Column (4 Desks)</h3>
                  <div className="space-y-2">
                    {room.rightColumn.map((desk) => (
                      <PrintDeskCard key={desk.id} desk={desk} colCode="R" />
                    ))}
                  </div>
                </div>
              </div>

              {/* CRITICAL: PAGE 2 BOTTOM GRADE COUNT SUMMARY FOR MATERIAL PREPARATION */}
              <div className="border-2 border-slate-900 p-6 rounded-2xl space-y-4 bg-slate-50">
                <div className="flex items-center justify-between border-b border-slate-400 pb-2">
                  <h3 className="text-sm font-black uppercase text-slate-900 tracking-wider">
                    EXAM MATERIAL PREPARATION SUMMARY ({room.name})
                  </h3>
                  <span className="text-xs font-bold text-slate-700">
                    Total Students in Room: {room.seatedCount}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-3 text-xs">
                  {Object.entries(room.gradeCounts).map(([grade, count]) => (
                    <div
                      key={grade}
                      className="p-3 bg-white border border-slate-400 rounded-xl flex items-center justify-between"
                    >
                      <span className="font-bold text-slate-800">Class {grade}:</span>
                      <strong className="text-base font-black text-indigo-950">{count} papers</strong>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-slate-600 italic">
                  * Verify exam paper packets for each grade match the student counts listed above before entering the exam hall.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* Helper for Print Desk Box */
const PrintDeskCard: React.FC<PrintDeskCardProps> = ({ desk, colCode }) => {
  return (
    <div className="border border-slate-400 bg-white p-2 rounded text-[10px] space-y-1 shadow-none">
      <div className="font-bold text-slate-700 border-b border-slate-200 pb-0.5 flex justify-between">
        <span>Desk {colCode}{desk.deskNumber}</span>
        {desk.hasConflict && <span className="text-rose-700 font-black">⚠️ Same Grade</span>}
      </div>

      <div className="grid grid-cols-2 gap-1">
        {desk.leftSeat ? (
          <div className="bg-slate-50 p-1 border border-slate-300 rounded">
            <p className="font-bold truncate">{desk.leftSeat.name}</p>
            <p className="text-[9px] text-slate-600 font-semibold">
              Class: {desk.leftSeat.grade} • {desk.leftSeat.variant}
            </p>
          </div>
        ) : (
          <div className="text-slate-400 italic p-1 border border-dashed rounded">Empty</div>
        )}

        {desk.rightSeat ? (
          <div className="bg-slate-50 p-1 border border-slate-300 rounded">
            <p className="font-bold truncate">{desk.rightSeat.name}</p>
            <p className="text-[9px] text-slate-600 font-semibold">
              Class: {desk.rightSeat.grade} • {desk.rightSeat.variant}
            </p>
          </div>
        ) : (
          <div className="text-slate-400 italic p-1 border border-dashed rounded">Empty</div>
        )}
      </div>
    </div>
  );
};
