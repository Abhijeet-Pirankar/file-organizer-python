import {
  AnalyzeResponse,
  OrganizeResponse,
  UndoResponse,
  WatchResponse,
} from '../types';

const API_BASE = 'http://127.0.0.1:8000/api';

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = await response.json();
    if (data && typeof data.detail === 'string') return data.detail;
    if (data && typeof data.message === 'string') return data.message;
  } catch {
    // ignore JSON parse failure
  }
  return fallback;
}

export const organizerApi = {
  browseFolder: async (): Promise<string> => {
    const response = await fetch(`${API_BASE}/browse`);
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to open folder picker'));
    }
    const data = (await response.json()) as { path?: string };
    return data.path ?? '';
  },

  analyzeFolder: async (folder: string, recursive: boolean): Promise<AnalyzeResponse> => {
    const response = await fetch(`${API_BASE}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ folder, recursive }),
    });
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to analyze folder'));
    }
    return (await response.json()) as AnalyzeResponse;
  },

  organizeFiles: async (folder: string, recursive: boolean): Promise<OrganizeResponse> => {
    const response = await fetch(`${API_BASE}/organize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ folder, recursive }),
    });
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to organize files'));
    }
    const data = (await response.json()) as OrganizeResponse;
    return {
      success: Boolean(data.success),
      errors: Array.isArray(data.errors) ? data.errors : [],
    };
  },

  undoOrganize: async (): Promise<UndoResponse> => {
    const response = await fetch(`${API_BASE}/undo`, { method: 'POST' });
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to undo last session'));
    }
    return (await response.json()) as UndoResponse;
  },

  watchFolder: async (folder: string): Promise<WatchResponse> => {
    const response = await fetch(`${API_BASE}/watch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ folder }),
    });
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, 'Failed to toggle folder watch'));
    }
    return (await response.json()) as WatchResponse;
  },
};

export { API_BASE };
