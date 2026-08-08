import React, { useState } from 'react';
import { RawStudent } from '../types';
import { parseStudentText } from '../utils/allocator';
import {
  Upload,
  FileText,
  Plus,
  Trash2,
  Sparkles,
  ListPlus,
  CheckCircle,
  HelpCircle,
  Users,
} from 'lucide-react';

interface InputSectionProps {
  rawStudents: RawStudent[];
  setRawStudents: (students: RawStudent[]) => void;
  roomPrefix: string;
  setRoomPrefix: (prefix: string) => void;
  variantA: string;
  setVariantA: (v: string) => void;
  variantB: string;
  setVariantB: (v: string) => void;
  onLoadSample: () => void;
  onProceedToMap: () => void;
}

export const InputSection: React.FC<InputSectionProps> = ({
  rawStudents,
  setRawStudents,
  roomPrefix,
  setRoomPrefix,
  variantA,
  setVariantA,
  variantB,
  setVariantB,
  onLoadSample,
  onProceedToMap,
}) => {
  const [pasteText, setPasteText] = useState('');
  const [singleName, setSingleName] = useState('');
  const [singleGrade, setSingleGrade] = useState('');
  const [singleStudentId, setSingleStudentId] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'paste' | 'file' | 'manual'>('paste');

  // Handle file drop or selection
  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (content) {
        const parsed = parseStudentText(content);
        if (parsed.length > 0) {
          setRawStudents([...rawStudents, ...parsed]);
        }
      }
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleParsePaste = () => {
    if (!pasteText.trim()) return;
    const parsed = parseStudentText(pasteText);
    if (parsed.length > 0) {
      setRawStudents([...rawStudents, ...parsed]);
      setPasteText('');
    }
  };

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!singleName.trim() || !singleGrade.trim()) return;

    const newStudent: RawStudent = {
      id: `manual-${Date.now()}`,
      name: singleName.trim(),
      grade: singleGrade.trim().toUpperCase(),
      studentId: singleStudentId.trim() || `STU-${Math.floor(1000 + Math.random() * 9000)}`,
    };

    setRawStudents([...rawStudents, newStudent]);
    setSingleName('');
    setSingleGrade('');
    setSingleStudentId('');
  };

  const handleRemoveStudent = (id: string) => {
    setRawStudents(rawStudents.filter((s) => s.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear the entire student list?')) {
      setRawStudents([]);
    }
  };

  // Group stats
  const gradeCounts: Record<string, number> = {};
  rawStudents.forEach((s) => {
    gradeCounts[s.grade] = (gradeCounts[s.grade] || 0) + 1;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Overview Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white border border-indigo-900/50 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-semibold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 rounded-full">
              Step 1: Student Roster
            </span>
            <span className="text-xs text-slate-400">• Total Uploaded: {rawStudents.length}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Upload or Enter Student List</h2>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Upload your student list via CSV, copy-paste columns from Excel/Sheets, or enter manually.
            The algorithm will assign students into <strong>13-desk classrooms (26 seats max)</strong> while guaranteeing students of the same grade do not sit together at any desk.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onLoadSample}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm rounded-xl shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Load Demo Students</span>
          </button>

          {rawStudents.length > 0 && (
            <button
              onClick={onProceedToMap}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl shadow-md transition-all"
            >
              <span>Generate Seating Plan & Map</span>
              <CheckCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Upload Controls & Current Roster Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input Controls & Settings (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Room & Variant Configuration Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              Exam & Room Settings
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Room Name Prefix
                </label>
                <input
                  type="text"
                  value={roomPrefix}
                  onChange={(e) => setRoomPrefix(e.target.value)}
                  placeholder="e.g. Room, Hall"
                  className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Variant 1 Name
                </label>
                <input
                  type="text"
                  value={variantA}
                  onChange={(e) => setVariantA(e.target.value)}
                  placeholder="Variant A"
                  className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Variant 2 Name
                </label>
                <input
                  type="text"
                  value={variantB}
                  onChange={(e) => setVariantB(e.target.value)}
                  placeholder="Variant B"
                  className="w-full text-xs font-medium px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Input Method Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Input Sub-Tabs */}
            <div className="flex border-b border-slate-200 bg-slate-50">
              <button
                onClick={() => setActiveTab('paste')}
                className={`flex-1 py-3 px-3 text-xs font-semibold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'paste'
                    ? 'border-indigo-600 text-indigo-600 bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Copy / Paste Text
              </button>

              <button
                onClick={() => setActiveTab('file')}
                className={`flex-1 py-3 px-3 text-xs font-semibold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'file'
                    ? 'border-indigo-600 text-indigo-600 bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                Upload File
              </button>

              <button
                onClick={() => setActiveTab('manual')}
                className={`flex-1 py-3 px-3 text-xs font-semibold border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'manual'
                    ? 'border-indigo-600 text-indigo-600 bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                Add Single
              </button>
            </div>

            <div className="p-5">
              {/* Tab 1: Copy-Paste */}
              {activeTab === 'paste' && (
                <div className="space-y-4">
                  <div className="flex items-start gap-2 bg-indigo-50/60 p-3 rounded-xl border border-indigo-100 text-xs text-indigo-900">
                    <HelpCircle className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <span>
                      Paste text from Excel/Sheets or CSV format. Format example:
                      <br />
                      <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-indigo-200 mt-1 inline-block">
                        Full Name, Class/Grade, Student ID
                      </code>
                    </span>
                  </div>

                  <textarea
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                    placeholder={`Alexander Wright, 9A, STU-9001\nSophia Martinez, 10B, STU-1002\nEthan Chen, 11A, STU-1103\n...`}
                    rows={8}
                    className="w-full text-xs font-mono p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  />

                  <button
                    onClick={handleParsePaste}
                    disabled={!pasteText.trim()}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <ListPlus className="w-4 h-4" />
                    <span>Import Text to List</span>
                  </button>
                </div>
              )}

              {/* Tab 2: File Upload Dropzone */}
              {activeTab === 'file' && (
                <div className="space-y-4">
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                      dragActive
                        ? 'border-indigo-600 bg-indigo-50/80 scale-[1.01]'
                        : 'border-slate-300 bg-slate-50 hover:bg-slate-100/80 hover:border-slate-400'
                    }`}
                  >
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      Drag & Drop CSV / TXT / TSV file here
                    </p>
                    <p className="text-[11px] text-slate-600 mt-1">or click below to browse</p>

                    <label className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl cursor-pointer shadow-sm">
                      Browse File
                      <input
                        type="file"
                        accept=".csv,.txt,.tsv"
                        onChange={handleFileInput}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Tab 3: Manual Entry Form */}
              {activeTab === 'manual' && (
                <form onSubmit={handleAddSingle} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={singleName}
                      onChange={(e) => setSingleName(e.target.value)}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Class / Grade <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={singleGrade}
                        onChange={(e) => setSingleGrade(e.target.value)}
                        placeholder="e.g. 9A, Grade 10"
                        className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Student ID
                      </label>
                      <input
                        type="text"
                        value={singleStudentId}
                        onChange={(e) => setSingleStudentId(e.target.value)}
                        placeholder="e.g. STU-1092"
                        className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Student to List</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Uploaded Student Roster & Grade Breakdown (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Current Student Roster ({rawStudents.length})
                </h3>
                <p className="text-xs text-slate-600">
                  Review students before allocating to classrooms
                </p>
              </div>

              {rawStudents.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Grade breakdown pills */}
            {Object.keys(gradeCounts).length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Grade Breakdown:
                </span>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(gradeCounts).map(([grade, count]) => (
                    <span
                      key={grade}
                      className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200"
                    >
                      Class {grade}: <strong className="text-indigo-600">{count}</strong>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Table or Empty state */}
            {rawStudents.length === 0 ? (
              <div className="py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">No students uploaded yet</p>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  Click "Load Demo Students" at top right to quickly see the app in action, or paste a list on the left!
                </p>
                <button
                  onClick={onLoadSample}
                  className="mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl shadow-sm inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Load Sample Student Roster</span>
                </button>
              </div>
            ) : (
              <div className="max-h-[420px] overflow-y-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider sticky top-0 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2.5">#</th>
                      <th className="px-4 py-2.5">Full Name</th>
                      <th className="px-4 py-2.5">Class / Grade</th>
                      <th className="px-4 py-2.5">Student ID</th>
                      <th className="px-4 py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {rawStudents.map((s, idx) => (
                      <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-2 text-slate-600 font-mono">{idx + 1}</td>
                        <td className="px-4 py-2 font-semibold text-slate-800">{s.name}</td>
                        <td className="px-4 py-2">
                          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold rounded border border-indigo-200">
                            {s.grade}
                          </span>
                        </td>
                        <td className="px-4 py-2 font-mono text-slate-600">{s.studentId}</td>
                        <td className="px-4 py-2 text-right">
                          <button
                            onClick={() => handleRemoveStudent(s.id)}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
