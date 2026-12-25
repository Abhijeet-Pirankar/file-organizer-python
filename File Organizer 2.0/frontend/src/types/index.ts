export type NavTab = 'home' | 'history' | 'settings';

export type CategoryKey =
  | 'Images'
  | 'PDFs'
  | 'Videos'
  | 'Documents'
  | 'Music'
  | 'Others';

export interface FileInfo {
  filename: string;
  size: number; // in bytes
  category: string;
  status: 'Ready' | 'Organized' | 'Error';
  path?: string;
}

export interface Statistics {
  totalFiles: number;
  organized: number;
  duplicates: number;
  errors: number;
  others: number;
  totalSize: number; // in bytes
}

export interface CategoryProgress {
  name: string;
  count: number;
  percentage: number;
}

export interface AnalyzeResponse {
  files: FileInfo[];
  stats: Statistics;
  categories: CategoryProgress[];
}

export interface OrganizeResponse {
  success: boolean;
  errors: string[];
}

export interface UndoResponse {
  success: boolean;
  message?: string;
  details?: {
    restored: number;
    skipped: number;
    errors: string[];
    total: number;
  };
}

export interface WatchResponse {
  status: 'started' | 'stopped';
}

export type StatusTone = 'success' | 'info' | 'warning' | 'error';

export interface HistoryEntry {
  id: string;
  timestamp: string;
  action: 'organize' | 'undo' | 'watch_start' | 'watch_stop' | 'analyze';
  folder: string;
  fileCount: number;
  status: 'success' | 'warning' | 'error';
  message: string;
}

export type DuplicateActionPref = 'keep_both' | 'skip' | 'replace' | 'ask';

export interface AppSettings {
  duplicateAction: DuplicateActionPref;
  recursive: boolean;
  theme: 'light' | 'dark';
}

export const ORGANIZE_CATEGORIES: CategoryKey[] = [
  'Images',
  'PDFs',
  'Videos',
  'Documents',
  'Music',
  'Others',
];

/**
 * Maps backend category names (from categories.py / server.py)
 * to the 6 primary UI filter checkboxes in the right panel.
 */
export function mapBackendCategoryToFilterKey(backendCategory: string): CategoryKey {
  const normalized = backendCategory.trim().toLowerCase();
  if (normalized === 'images') return 'Images';
  if (normalized === 'pdfs') return 'PDFs';
  if (normalized === 'videos') return 'Videos';
  if (normalized === 'docs' || normalized === 'documents') return 'Documents';
  if (normalized === 'music') return 'Music';
  return 'Others';
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, index);
  return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`;
}
