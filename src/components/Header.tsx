import React from 'react';
import {
  Users,
  LayoutGrid,
  FileSpreadsheet,
  Printer,
  Sparkles,
  Upload,
  Layers,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'list' | 'map' | 'input';
  setActiveTab: (tab: 'list' | 'map' | 'input') => void;
  onLoadSample: () => void;
  onOpenPrint: () => void;
  onExportCSV: () => void;
  totalStudents: number;
  totalRooms: number;
  conflictsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onLoadSample,
  onOpenPrint,
  onExportCSV,
  totalStudents,
  totalRooms,
  conflictsCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-slate-100 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 rounded-xl shadow-md text-white">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Exam Seating Plan Generator
                </h1>
                <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full">
                  3-Column Layout
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Grade-separated seating allocator • 13 Desks (26 seats) per room
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => setActiveTab('list')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'list'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Page 1: Student List</span>
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'map'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Page 2: Visual Map</span>
            </button>

            <button
              onClick={() => setActiveTab('input')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'input'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>Upload / Data</span>
            </button>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onLoadSample}
              title="Load realistic sample student list"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Sample Data</span>
            </button>

            <button
              onClick={onExportCSV}
              disabled={totalStudents === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={onOpenPrint}
              disabled={totalStudents === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Plan</span>
            </button>
          </div>
        </div>

        {/* Sub-bar Stats */}
        {totalStudents > 0 && (
          <div className="flex items-center justify-between py-2 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span>
                Total Students: <strong className="text-slate-200">{totalStudents}</strong>
              </span>
              <span>•</span>
              <span>
                Classrooms Required: <strong className="text-slate-200">{totalRooms}</strong>
              </span>
              <span>•</span>
              <span>
                Capacity: <strong className="text-slate-200">26 per room</strong> (13 desks × 2)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {conflictsCount === 0 ? (
                <span className="flex items-center gap-1 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> All desks grade-separated
                </span>
              ) : (
                <span className="flex items-center gap-1 text-amber-400 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5" /> {conflictsCount} same-grade desk(s) due to uneven grade counts
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
