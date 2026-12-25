import { DragEvent, useState } from 'react';
import { FolderOpen } from 'lucide-react';
import { FileInfo } from '../types';

interface DropZoneProps {
  onBrowse: () => void;
  onDroppedFiles: (files: FileInfo[], detectedFolderPath: string | null) => void;
  isBusy: boolean;
}

function guessCategoryFromName(filename: string): string {
  const dot = filename.lastIndexOf('.');
  const ext = dot >= 0 ? filename.slice(dot).toLowerCase() : '';
  if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.tiff', '.svg', '.ico', '.heic', '.raw'].includes(ext)) {
    return 'Images';
  }
  if (ext === '.pdf') return 'PDFs';
  if (['.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv', '.webm', '.m4v', '.3gp'].includes(ext)) {
    return 'Videos';
  }
  if (['.docx', '.doc', '.txt', '.pptx', '.ppt', '.xlsx', '.xls', '.odt', '.ods', '.odp', '.rtf', '.csv', '.md'].includes(ext)) {
    return 'Docs';
  }
  if (['.mp3', '.wav', '.flac', '.aac', '.ogg', '.m4a', '.wma'].includes(ext)) {
    return 'Music';
  }
  if (['.zip', '.rar', '.7z', '.tar', '.gz', '.bz2', '.xz', '.iso'].includes(ext)) {
    return 'Archives';
  }
  if (['.exe', '.msi', '.dmg', '.apk', '.deb', '.rpm'].includes(ext)) {
    return 'Programs';
  }
  if (['.py', '.html', '.css', '.js', '.ts', '.java', '.cpp', '.c', '.h', '.cs', '.go', '.rs', '.json', '.xml', '.yaml', '.yml', '.sql'].includes(ext)) {
    return 'Code';
  }
  return 'Others';
}

interface ElectronLikeFile extends File {
  path?: string;
}

interface FileSystemEntryLike {
  isFile: boolean;
  isDirectory: boolean;
  name: string;
  file?: (callback: (file: File) => void, err?: (error: unknown) => void) => void;
  createReader?: () => {
    readEntries: (callback: (entries: FileSystemEntryLike[]) => void, err?: (error: unknown) => void) => void;
  };
}

function readEntryFiles(entry: FileSystemEntryLike): Promise<File[]> {
  return new Promise((resolve) => {
    if (entry.isFile && entry.file) {
      entry.file(
        (file) => resolve([file]),
        () => resolve([])
      );
      return;
    }

    if (entry.isDirectory && entry.createReader) {
      const reader = entry.createReader();
      const all: File[] = [];

      const readBatch = () => {
        reader.readEntries(
          async (entries) => {
            if (!entries.length) {
              resolve(all);
              return;
            }
            for (const child of entries) {
              const nested = await readEntryFiles(child);
              all.push(...nested);
            }
            readBatch();
          },
          () => resolve(all)
        );
      };

      readBatch();
      return;
    }

    resolve([]);
  });
}

function FolderPlusIllustration() {
  return (
    <svg
      width="112"
      height="92"
      viewBox="0 0 112 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="select-none"
    >
      {/* Back folder tab */}
      <path
        d="M14 22C14 17.5817 17.5817 14 22 14H41.1716C43.2933 14 45.3282 14.8429 46.8284 16.3431L51.6569 21.1716C53.1571 22.6718 55.192 23.5147 57.3137 23.5147H86C90.4183 23.5147 94 27.0964 94 31.5147V70C94 74.4183 90.4183 78 86 78H22C17.5817 78 14 74.4183 14 70V22Z"
        fill="#3B82F6"
      />
      {/* Document peeking out */}
      <rect x="26" y="18" width="52" height="36" rx="5" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
      <rect x="34" y="27" width="24" height="3.5" rx="1.75" fill="#BFDBFE" />
      <rect x="34" y="34" width="34" height="3.5" rx="1.75" fill="#DBEAFE" />
      <rect x="34" y="41" width="18" height="3.5" rx="1.75" fill="#DBEAFE" />
      {/* Front folder flap */}
      <path
        d="M11 40C11 35.5817 14.5817 32 19 32H89C93.4183 32 97 35.5817 97 40V69C97 74.5228 92.5228 79 87 79H21C15.4772 79 11 74.5228 11 69V40Z"
        fill="#60A5FA"
      />
      <path
        d="M11 40C11 35.5817 14.5817 32 19 32H89C93.4183 32 97 35.5817 97 40V46H11V40Z"
        fill="#93C5FD"
        fillOpacity="0.45"
      />
      {/* Plus badge */}
      <circle cx="88" cy="68" r="16" fill="#09090B" />
      <circle cx="88" cy="68" r="13" fill="#2563EB" />
      <path d="M88 62V74M82 68H94" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function DropZone({ onBrowse, onDroppedFiles, isBusy }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const related = event.relatedTarget as Node | null;
    if (!related || !event.currentTarget.contains(related)) {
      setIsDragging(false);
    }
  };

  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    const items = Array.from(event.dataTransfer.items ?? []);
    const collected: File[] = [];

    if (items.length > 0 && typeof items[0].webkitGetAsEntry === 'function') {
      for (const item of items) {
        const entry = item.webkitGetAsEntry() as unknown as FileSystemEntryLike | null;
        if (entry) {
          const entryFiles = await readEntryFiles(entry);
          collected.push(...entryFiles);
        }
      }
    } else {
      collected.push(...Array.from(event.dataTransfer.files ?? []));
    }

    if (collected.length === 0) return;

    // Detect full OS path when running in a desktop container (e.g. Electron / pywebview)
    let detectedFolderPath: string | null = null;
    const firstPath = (collected[0] as ElectronLikeFile).path;
    if (firstPath && typeof firstPath === 'string') {
      const sepIndex = Math.max(firstPath.lastIndexOf('\\'), firstPath.lastIndexOf('/'));
      if (sepIndex > 0) {
        detectedFolderPath = firstPath.slice(0, sepIndex);
      }
    }

    const mapped: FileInfo[] = collected.map((file) => ({
      filename: file.name,
      size: file.size,
      category: guessCategoryFromName(file.name),
      status: 'Ready',
      path: (file as ElectronLikeFile).path,
    }));

    onDroppedFiles(mapped, detectedFolderPath);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        if (!isBusy) onBrowse();
      }}
      onKeyDown={(event) => {
        if ((event.key === 'Enter' || event.key === ' ') && !isBusy) {
          event.preventDefault();
          onBrowse();
        }
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`h-full min-h-[340px] w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center px-6 py-10 transition-all cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/40 ${
        isDragging
          ? 'border-[#3B82F6] bg-[#2563EB]/10'
          : 'border-[#3F3F46] bg-[#0F0F12] hover:border-[#52525B] hover:bg-[#111114]'
      }`}
    >
      <div className={`mb-5 transition-transform duration-150 ${isDragging ? 'scale-105' : ''}`}>
        <FolderPlusIllustration />
      </div>

      <h2 className="text-[22px] font-bold text-[#FAFAFA] tracking-tight">
        Drop Files or Folder Here
      </h2>
      <p className="mt-1.5 text-[15px] text-[#71717A]">
        or click to browse
      </p>

      <button
        type="button"
        disabled={isBusy}
        onClick={(event) => {
          event.stopPropagation();
          onBrowse();
        }}
        className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] active:bg-[#1D4ED8] text-white text-[14px] font-semibold shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <FolderOpen className="w-4 h-4" strokeWidth={2.2} />
        {isBusy ? 'Opening Picker...' : 'Browse Files'}
      </button>
    </div>
  );
}
