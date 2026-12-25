import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FileInfo, formatBytes } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface FilePreviewProps {
  files: FileInfo[];
}

export function FilePreview({ files }: FilePreviewProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(files.map((f) => f.category)));
    unique.sort((a, b) => a.localeCompare(b));
    return unique;
  }, [files]);

  const filteredFiles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return files.filter((file) => {
      if (categoryFilter !== 'ALL' && file.category !== categoryFilter) {
        return false;
      }
      if (query && !file.filename.toLowerCase().includes(query) && !file.category.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });
  }, [files, search, categoryFilter]);

  const renderStatusBadge = (status: FileInfo['status']) => {
    if (status === 'Organized') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-[#22C55E] border border-emerald-500/30">
          Organized
        </span>
      );
    }
    if (status === 'Error') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/15 text-[#EF4444] border border-red-500/30">
          Conflict
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-[#3B82F6] border border-blue-500/30">
        Ready
      </span>
    );
  };

  return (
    <div className="bg-[#111114] border border-[#27272A] rounded-xl flex flex-col min-h-0 flex-1 overflow-hidden">
      {/* Toolbar */}
      <div className="p-3 border-b border-[#27272A] flex flex-wrap items-center justify-between gap-2.5 bg-[#0F0F12]">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search files..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[#27272A] bg-[#18181B] text-[13px] text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/30"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          aria-label="Filter by category"
          className="px-3 py-1.5 rounded-lg border border-[#27272A] bg-[#18181B] text-[13px] font-medium text-[#A1A1AA] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/30"
        >
          <option value="ALL">All Categories ({files.length})</option>
          {availableCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="flex-1 min-h-0 overflow-auto custom-scrollbar">
        {filteredFiles.length === 0 ? (
          <div className="h-full min-h-[160px] flex items-center justify-center p-6 text-[13px] text-[#71717A]">
            {files.length === 0
              ? 'No files match the currently selected categories.'
              : 'No files match your search or filter.'}
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#111114] border-b border-[#27272A] z-10">
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                <th className="py-2.5 px-4">Filename</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Size</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Category</th>
                <th className="py-2.5 px-4 whitespace-nowrap text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]/70 text-[13px]">
              {filteredFiles.map((file, idx) => (
                <tr
                  key={`${file.path ?? file.filename}-${idx}`}
                  className="hover:bg-[#18181B] transition-colors"
                >
                  <td className="py-2.5 px-4 max-w-[300px]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CategoryIcon category={file.category} size="sm" />
                      <span className="truncate font-medium text-[#FAFAFA]" title={file.path ?? file.filename}>
                        {file.filename}
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-[#71717A] whitespace-nowrap">
                    {formatBytes(file.size)}
                  </td>
                  <td className="py-2.5 px-3 text-[#A1A1AA] font-medium whitespace-nowrap">
                    {file.category}
                  </td>
                  <td className="py-2.5 px-4 text-right whitespace-nowrap">
                    {renderStatusBadge(file.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
