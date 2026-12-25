import { useCallback, useEffect, useMemo, useState } from 'react';
import { Folder, FolderOpen, Loader2, RefreshCw, X } from 'lucide-react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DropZone } from './components/DropZone';
import { RightPanel } from './components/RightPanel';
import { StatusBar } from './components/StatusBar';
import { Statistics } from './components/Statistics';
import { CategoryBreakdown } from './components/CategoryBreakdown';
import { FilePreview } from './components/FilePreview';
import { HistoryView } from './components/HistoryView';
import { SettingsView } from './components/SettingsView';
import { organizerApi } from './services/organizerApi';
import {
  AppSettings,
  CategoryKey,
  CategoryProgress,
  FileInfo,
  HistoryEntry,
  NavTab,
  ORGANIZE_CATEGORIES,
  Statistics as StatsType,
  StatusTone,
  mapBackendCategoryToFilterKey,
} from './types';

const HISTORY_STORAGE_KEY = 'file-organizer-history-v2';
const SETTINGS_STORAGE_KEY = 'file-organizer-settings-v2';

const DEFAULT_SELECTED_CATEGORIES: Record<CategoryKey, boolean> = ORGANIZE_CATEGORIES.reduce(
  (acc, key) => {
    acc[key] = true;
    return acc;
  },
  {} as Record<CategoryKey, boolean>
);

const DEFAULT_SETTINGS: AppSettings = {
  duplicateAction: 'keep_both',
  recursive: true,
  theme: 'dark',
};

function loadHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function loadSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      duplicateAction: parsed.duplicateAction ?? DEFAULT_SETTINGS.duplicateAction,
      recursive: typeof parsed.recursive === 'boolean' ? parsed.recursive : DEFAULT_SETTINGS.recursive,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [folderPath, setFolderPath] = useState('');
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [stats, setStats] = useState<StatsType | null>(null);
  const [categories, setCategories] = useState<CategoryProgress[]>([]);
  const [droppedOnlyMode, setDroppedOnlyMode] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState<Record<CategoryKey, boolean>>(
    DEFAULT_SELECTED_CATEGORIES
  );
  const [removeDuplicates, setRemoveDuplicates] = useState(true);
  const [keepOriginalStructure, setKeepOriginalStructure] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);

  const [status, setStatus] = useState('Ready to organize');
  const [statusTone, setStatusTone] = useState<StatusTone>('success');
  const [isBrowsing, setIsBrowsing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isOrganizing, setIsOrganizing] = useState(false);
  const [isWatching, setIsWatching] = useState(false);

  // Sync history & settings to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 50)));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [settings]);

  const appendHistory = useCallback((entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
    };
    setHistory((prev) => [newEntry, ...prev].slice(0, 50));
  }, []);

  // Effective recursive flag respects "Keep Original Structure"
  const effectiveRecursive = keepOriginalStructure ? false : settings.recursive;

  const filteredFiles = useMemo(
    () =>
      files.filter((file) => {
        const key = mapBackendCategoryToFilterKey(file.category);
        return selectedCategories[key];
      }),
    [files, selectedCategories]
  );

  const filteredStats = useMemo<StatsType | null>(() => {
    if (!stats && files.length === 0) return null;
    const totalSize = filteredFiles.reduce((sum, f) => sum + f.size, 0);
    const errors = filteredFiles.filter((f) => f.status === 'Error').length;
    const organized = filteredFiles.filter((f) => f.status === 'Organized').length;
    const others = filteredFiles.filter(
      (f) => mapBackendCategoryToFilterKey(f.category) === 'Others'
    ).length;

    return {
      totalFiles: filteredFiles.length,
      organized,
      duplicates: stats?.duplicates ?? 0,
      errors,
      others,
      totalSize,
    };
  }, [filteredFiles, files.length, stats]);

  const filteredCategories = useMemo<CategoryProgress[]>(() => {
    if (categories.length === 0 && filteredFiles.length === 0) return [];
    const counts = new Map<string, number>();
    for (const file of filteredFiles) {
      counts.set(file.category, (counts.get(file.category) ?? 0) + 1);
    }
    const total = filteredFiles.length;
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        percentage: total > 0 ? Math.round((count / total) * 10000) / 100 : 0,
      }))
      .sort((a, b) => b.count - a.count);
  }, [categories.length, filteredFiles]);

  const handleAnalyze = useCallback(
    async (targetFolder?: string) => {
      const folder = targetFolder ?? folderPath;
      if (!folder) {
        setStatus('Select a folder first');
        setStatusTone('warning');
        return;
      }

      setIsAnalyzing(true);
      setDroppedOnlyMode(false);
      setStatus('Analyzing folder...');
      setStatusTone('info');

      try {
        const data = await organizerApi.analyzeFolder(folder, effectiveRecursive);
        setFiles(data.files);
        setStats(data.stats);
        setCategories(data.categories);
        setStatus(`Preview ready — ${data.files.length} files found`);
        setStatusTone('success');
        appendHistory({
          action: 'analyze',
          folder,
          fileCount: data.files.length,
          status: 'success',
          message: `Scanned ${data.files.length} files (${data.stats.duplicates} duplicates, ${data.stats.errors} conflicts).`,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Error analyzing folder';
        setStatus(message);
        setStatusTone('error');
      } finally {
        setIsAnalyzing(false);
      }
    },
    [folderPath, effectiveRecursive, appendHistory]
  );

  const handleBrowse = async () => {
    setIsBrowsing(true);
    setStatus('Opening folder picker...');
    setStatusTone('info');

    try {
      const selectedPath = await organizerApi.browseFolder();
      if (selectedPath) {
        setFolderPath(selectedPath);
        setActiveTab('home');
        setStatus('Folder selected');
        setStatusTone('success');
        await handleAnalyze(selectedPath);
      } else {
        setStatus('Ready to organize');
        setStatusTone('success');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not open folder picker';
      setStatus(message);
      setStatusTone('error');
    } finally {
      setIsBrowsing(false);
    }
  };

  const handleDroppedFiles = async (droppedFiles: FileInfo[], detectedFolderPath: string | null) => {
    setActiveTab('home');
    setFiles(droppedFiles);
    setStats({
      totalFiles: droppedFiles.length,
      organized: 0,
      duplicates: 0,
      errors: 0,
      others: droppedFiles.filter((f) => mapBackendCategoryToFilterKey(f.category) === 'Others').length,
      totalSize: droppedFiles.reduce((sum, f) => sum + f.size, 0),
    });
    setCategories([]);

    if (detectedFolderPath) {
      setFolderPath(detectedFolderPath);
      setDroppedOnlyMode(false);
      await handleAnalyze(detectedFolderPath);
    } else {
      setFolderPath('');
      setDroppedOnlyMode(true);
      setStatus('Dropped files previewed — click Browse to grant folder path for organizing');
      setStatusTone('warning');
    }
  };

  const handleClearWorkspace = () => {
    setFolderPath('');
    setFiles([]);
    setStats(null);
    setCategories([]);
    setDroppedOnlyMode(false);
    setIsWatching(false);
    setStatus('Ready to organize');
    setStatusTone('success');
  };

  const handleOrganize = async () => {
    if (!folderPath) {
      setStatus('Click Browse Files to select a folder path first');
      setStatusTone('warning');
      return;
    }

    setIsOrganizing(true);
    setStatus('Organizing files...');
    setStatusTone('info');

    try {
      const result = await organizerApi.organizeFiles(folderPath, effectiveRecursive);
      if (result.success) {
        const errorCount = result.errors.length;
        const count = filteredFiles.length || files.length;
        setFiles((prev) =>
          prev.map((file) => {
            const key = mapBackendCategoryToFilterKey(file.category);
            return selectedCategories[key] ? { ...file, status: 'Organized' } : file;
          })
        );
        setStatus(
          errorCount > 0
            ? `Organized with ${errorCount} warning${errorCount === 1 ? '' : 's'}`
            : `Organized ${count} ${count === 1 ? 'file' : 'files'}`
        );
        setStatusTone(errorCount > 0 ? 'warning' : 'success');
        appendHistory({
          action: 'organize',
          folder: folderPath,
          fileCount: count,
          status: errorCount > 0 ? 'warning' : 'success',
          message:
            errorCount > 0
              ? `Completed with ${errorCount} error(s): ${result.errors[0]}`
              : `Successfully organized ${count} files.`,
        });
      } else {
        setStatus('Organization failed');
        setStatusTone('error');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error organizing files';
      setStatus(message);
      setStatusTone('error');
      appendHistory({
        action: 'organize',
        folder: folderPath,
        fileCount: 0,
        status: 'error',
        message,
      });
    } finally {
      setIsOrganizing(false);
    }
  };

  const handleUndo = async () => {
    setStatus('Undoing last session...');
    setStatusTone('info');

    try {
      const result = await organizerApi.undoOrganize();
      if (result.success) {
        const restored = result.details?.restored ?? 0;
        setStatus(restored > 0 ? `Restored ${restored} files` : 'Undo complete');
        setStatusTone('success');
        appendHistory({
          action: 'undo',
          folder: folderPath || 'Last organized folder',
          fileCount: restored,
          status: 'success',
          message: `Restored ${restored} files to their original locations.`,
        });
        if (folderPath) {
          await handleAnalyze(folderPath);
        }
      } else {
        setStatus(result.message ?? 'Nothing to undo');
        setStatusTone('warning');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error undoing last session';
      setStatus(message);
      setStatusTone('error');
    }
  };

  const handleToggleWatch = async () => {
    if (!folderPath) {
      setStatus('Select a folder first to watch');
      setStatusTone('warning');
      return;
    }

    try {
      const result = await organizerApi.watchFolder(folderPath);
      const started = result.status === 'started';
      setIsWatching(started);
      setStatus(started ? 'Watching folder for new files...' : 'Stopped watching folder');
      setStatusTone(started ? 'info' : 'success');
      appendHistory({
        action: started ? 'watch_start' : 'watch_stop',
        folder: folderPath,
        fileCount: 0,
        status: 'success',
        message: started ? 'Started real-time folder monitoring.' : 'Stopped folder monitoring.',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error toggling watch mode';
      setStatus(message);
      setStatusTone('error');
    }
  };

  const handleToggleCategory = (category: CategoryKey) => {
    setSelectedCategories((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const showWorkspace = Boolean(folderPath) || files.length > 0;
  const isBusy = isBrowsing || isAnalyzing || isOrganizing;

  return (
    <div className="h-screen w-screen flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-hidden">
      {/* 1) Top Header Bar */}
      <Header />

      {/* Main 3-Column Body */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* 2) Left Vertical Sidebar */}
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        {/* 3) Center Workspace */}
        <main className="flex-1 min-w-0 min-h-0 bg-[#09090B] p-6 flex flex-col overflow-hidden">
          {activeTab === 'home' && !showWorkspace && (
            <DropZone
              onBrowse={handleBrowse}
              onDroppedFiles={handleDroppedFiles}
              isBusy={isBrowsing}
            />
          )}

          {activeTab === 'home' && showWorkspace && (
            <div className="h-full flex flex-col gap-4 min-h-0 animate-fade-in">
              {/* Selected folder path chip + actions */}
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 min-w-0 flex-1 bg-[#111114] border border-[#27272A] rounded-xl px-3 py-2">
                  <Folder className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span
                    className="text-[13px] font-medium text-[#FAFAFA] truncate"
                    title={folderPath || 'Dropped files (no OS path detected)'}
                  >
                    {folderPath || 'Dropped files — click Change to pick folder path'}
                  </span>
                  <button
                    type="button"
                    onClick={handleClearWorkspace}
                    title="Clear selection"
                    className="ml-auto p-1 rounded-md text-[#71717A] hover:text-[#FAFAFA] hover:bg-[#27272A] transition-colors shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleBrowse}
                    disabled={isBusy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#18181B] border border-[#27272A] hover:bg-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA] text-[13px] font-medium transition-colors disabled:opacity-50"
                  >
                    <FolderOpen className="w-4 h-4" />
                    Change
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnalyze()}
                    disabled={!folderPath || isBusy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white text-[13px] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAnalyzing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    {stats ? 'Re-analyze' : 'Analyze'}
                  </button>
                </div>
              </div>

              {droppedOnlyMode && (
                <div className="shrink-0 rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 text-[12px] text-[#F59E0B]">
                  Browsers don&apos;t expose the full folder path for drag-and-drop. Click{' '}
                  <strong>Change</strong> to select the folder with the native picker before organizing.
                </div>
              )}

              {/* Statistics cards */}
              {filteredStats && (
                <div className="shrink-0">
                  <Statistics stats={filteredStats} />
                </div>
              )}

              {/* Category breakdown bars */}
              {filteredCategories.length > 0 && (
                <div className="shrink-0">
                  <CategoryBreakdown categories={filteredCategories} />
                </div>
              )}

              {/* File preview table with search & filter */}
              <FilePreview files={filteredFiles} />
            </div>
          )}

          {activeTab === 'history' && (
            <HistoryView
              entries={history}
              onClearHistory={() => setHistory([])}
              onUndo={handleUndo}
              onToggleWatch={handleToggleWatch}
              hasFolder={Boolean(folderPath)}
              isWatching={isWatching}
              isOrganizing={isOrganizing}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              keepOriginalStructure={keepOriginalStructure}
              onToggleKeepOriginalStructure={() => setKeepOriginalStructure((v) => !v)}
            />
          )}
        </main>

        {/* 4) Right Settings Panel */}
        <RightPanel
          selectedCategories={selectedCategories}
          onToggleCategory={handleToggleCategory}
          removeDuplicates={removeDuplicates}
          onToggleRemoveDuplicates={() => setRemoveDuplicates((v) => !v)}
          keepOriginalStructure={keepOriginalStructure}
          onToggleKeepOriginalStructure={() => setKeepOriginalStructure((v) => !v)}
          hasFolder={Boolean(folderPath)}
          isOrganizing={isOrganizing}
          isWatching={isWatching}
          onOrganize={handleOrganize}
          onUndo={handleUndo}
          onToggleWatch={handleToggleWatch}
        />
      </div>

      {/* 5) Bottom Status Bar */}
      <StatusBar
        status={status}
        tone={statusTone}
        fileCount={filteredFiles.length}
        isLoading={isBusy}
      />
    </div>
  );
}

export default App;
