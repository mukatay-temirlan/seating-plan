import React, { useState } from 'react';
import { Classroom, AllocatedStudent } from '../types';
import { getGradeStyle } from '../data/sampleStudents';
import {
  Search,
  Filter,
  FileSpreadsheet,
  Printer,
  ArrowUpDown,
  Edit2,
  Check,
  X,
  Users,
} from 'lucide-react';

interface StudentListViewProps {
  classrooms: Classroom[];
  onOpenPrint: () => void;
  onExportCSV: () => void;
  onUpdateStudent?: (
    updatedStudent: AllocatedStudent,
    newRoomId: string
  ) => void;
}

export const StudentListView: React.FC<StudentListViewProps> = ({
  classrooms,
  onOpenPrint,
  onExportCSV,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'seating' | 'name' | 'grade' | 'room'>(
    'seating'
  );
  const [editingStudent, setEditingStudent] = useState<AllocatedStudent | null>(
    null
  );
  const [editName, setEditName] = useState('');
  const [editGrade, setEditGrade] = useState('');

  // Collect all allocated students across all classrooms
  const allAllocations: AllocatedStudent[] = classrooms.flatMap(
    (c) => c.allAllocations
  );

  // Extract unique grades for filter dropdown
  const uniqueGrades = Array.from(
    new Set(allAllocations.map((a) => a.grade))
  ).sort();

  // Filter students
  const filteredAllocations = allAllocations.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.seatingId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRoom =
      selectedRoomId === 'all' || student.roomId === selectedRoomId;
    const matchesGrade =
      selectedGrade === 'all' || student.grade === selectedGrade;

    return matchesSearch && matchesRoom && matchesGrade;
  });

  // Sort students
  const sortedAllocations = [...filteredAllocations].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'grade') return a.grade.localeCompare(b.grade);
    if (sortBy === 'room') return a.roomName.localeCompare(b.roomName);

    // Default: Sort by seating ID
    return a.seatingId.localeCompare(b.seatingId);
  });

  const handleStartEdit = (s: AllocatedStudent) => {
    setEditingStudent(s);
    setEditName(s.name);
    setEditGrade(s.grade);
  };

  const handleSaveEdit = () => {
    if (!editingStudent) return;
    editingStudent.name = editName;
    editingStudent.grade = editGrade;
    setEditingStudent(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Page Title & Controls Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-full border border-indigo-200">
                Page 1
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                Official Exam Attendance & Seating List
              </h2>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Includes full name, class, ID, signature line, assigned variant, and seating location ID.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onExportCSV}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors shadow-sm"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={onOpenPrint}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Page 1 (Attendance)</span>
            </button>
          </div>
        </div>

        {/* Search, Filters, & Sorting Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, ID, seating..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>

          {/* Room Filter */}
          <div className="flex items-center gap-2 bg-slate-50/50 border border-slate-300 rounded-xl px-3 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedRoomId}
              onChange={(e) => setSelectedRoomId(e.target.value)}
              className="w-full bg-transparent text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="all">All Rooms ({classrooms.length})</option>
              {classrooms.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.seatedCount} students)
                </option>
              ))}
            </select>
          </div>

          {/* Grade Filter */}
          <div className="flex items-center gap-2 bg-slate-50/50 border border-slate-300 rounded-xl px-3 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full bg-transparent text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="all">All Classes / Grades</option>
              {uniqueGrades.map((g) => (
                <option key={g} value={g}>
                  Class {g}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2 bg-slate-50/50 border border-slate-300 rounded-xl px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-transparent text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="seating">Sort by Seating ID</option>
              <option value="name">Sort by Full Name</option>
              <option value="grade">Sort by Class/Grade</option>
              <option value="room">Sort by Classroom</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-100 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 border-b border-slate-800">#</th>
                <th className="px-4 py-3 border-b border-slate-800">
                  A. Full Name
                </th>
                <th className="px-4 py-3 border-b border-slate-800">
                  Class / Grade
                </th>
                <th className="px-4 py-3 border-b border-slate-800">
                  Student ID
                </th>
                <th className="px-4 py-3 border-b border-slate-800 text-center">
                  Exam Variant
                </th>
                <th className="px-4 py-3 border-b border-slate-800">
                  Seating ID
                </th>
                <th className="px-4 py-3 border-b border-slate-800 text-center min-w-[160px]">
                  Signature
                </th>
                <th className="px-4 py-3 border-b border-slate-800 text-right">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {sortedAllocations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-sm">
                      No students match the current filters
                    </p>
                    <p className="text-xs mt-1">
                      Try clearing search or changing room/grade filters.
                    </p>
                  </td>
                </tr>
              ) : (
                sortedAllocations.map((student, idx) => {
                  const style = getGradeStyle(student.grade);
                  return (
                    <tr
                      key={student.id + student.seatingId}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-slate-400 font-medium">
                        {idx + 1}
                      </td>

                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {student.name}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 font-bold rounded-md border text-[11px] ${style.bg} ${style.text} ${style.border}`}
                        >
                          {student.grade}
                        </span>
                      </td>

                      <td className="px-4 py-3 font-mono font-medium text-slate-700">
                        {student.studentId}
                      </td>

                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 font-bold rounded-full text-[11px] border ${
                            student.variant.includes('A') || student.variant.includes('1')
                              ? 'bg-amber-50 text-amber-800 border-amber-300'
                              : 'bg-indigo-50 text-indigo-800 border-indigo-300'
                          }`}
                        >
                          {student.variant}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <span className="font-mono font-bold text-indigo-900 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-300">
                          {student.seatingId}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-center">
                        <div className="border-b border-dashed border-slate-400 h-6 w-32 mx-auto flex items-end justify-center text-[10px] text-slate-300 italic">
                          (sign here)
                        </div>
                      </td>

                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleStartEdit(student)}
                          className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit Student Info"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between">
          <span>
            Showing <strong>{sortedAllocations.length}</strong> of{' '}
            <strong>{allAllocations.length}</strong> allocated students
          </span>
          <span className="text-[11px] text-slate-600 italic">
            * Signature column designed for printed attendance sheet signing.
          </span>
        </div>
      </div>

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                Edit Student Details
              </h3>
              <button
                onClick={() => setEditingStudent(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Class / Grade
                </label>
                <input
                  type="text"
                  value={editGrade}
                  onChange={(e) => setEditGrade(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1">
                <p>
                  <strong>Seating Location:</strong> {editingStudent.seatingId}
                </p>
                <p>
                  <strong>Assigned Variant:</strong> {editingStudent.variant}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                onClick={() => setEditingStudent(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center gap-1.5 shadow-sm"
              >
                <Check className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
