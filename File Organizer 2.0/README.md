# 📂 Advanced File Organizer 2.0

> **A modern file organization app with a FastAPI Python backend and a React + Vite frontend.**

![Python](https://img.shields.io/badge/Python-3.11+-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🖥 **Modern Web UI** | Dark glassmorphism interface built with React, Vite, TypeScript, and Tailwind CSS |
| 📁 **Native Folder Picker** | Browse button triggers a native Windows folder dialog via `folder_picker.py` |
| 🔍 **Analyze & Preview Mode** | Scan a folder without moving files — view file list, categories, sizes, and conflict counts |
| ⚡ **Smart Organize** | Move files into category folders in one click via FastAPI backend |
| ↩ **Undo** | Restore all files from the most recent organization session (persisted in `~/.file_organizer/undo_history.json`) |
| 🔁 **Duplicate Detection** | Detects filename conflicts and identical file content using SHA-256 hashing |
| 📂 **Recursive Scanning** | Toggle optional subfolder scanning from the UI |
| 👁‍🗨 **Watch Folder** | Auto-organize newly added files in real time using `watchdog` |
| 📊 **Statistics & Category Breakdown** | Live summary cards, total size, and percentage breakdown by category |
| ⚙ **Custom Categories & Rules (Backend)** | Configurable custom extensions and rule-based keyword routing via `config_manager.py` and `categories.py` |
| 📝 **Structured Logging** | Human-readable `log.txt` and machine-readable `organizer_log.jsonl` |
| 📄 **Report Generation** | Auto-generated `report.txt` summary after each organize run |

---

## 📁 Supported Categories

| Category | Extensions |
|---|---|
| 🖼 Images | `.jpg` `.jpeg` `.png` `.gif` `.webp` `.bmp` `.tiff` `.svg` `.ico` `.heic` `.raw` |
| 📄 PDFs | `.pdf` |
| 🎬 Videos | `.mp4` `.mkv` `.avi` `.mov` `.wmv` `.flv` `.webm` `.m4v` `.3gp` |
| 📝 Docs | `.docx` `.doc` `.txt` `.pptx` `.ppt` `.xlsx` `.xls` `.odt` `.ods` `.odp` `.rtf` `.csv` `.md` |
| 🎵 Music | `.mp3` `.wav` `.flac` `.aac` `.ogg` `.m4a` `.wma` |
| 🗜 Archives | `.zip` `.rar` `.7z` `.tar` `.gz` `.bz2` `.xz` `.iso` |
| ⚙ Programs | `.exe` `.msi` `.dmg` `.apk` `.deb` `.rpm` |
| 💻 Code | `.py` `.html` `.css` `.js` `.ts` `.java` `.cpp` `.c` `.h` `.cs` `.go` `.rs` `.rb` `.php` `.swift` `.kt` `.json` `.xml` `.yaml` `.yml` `.toml` `.sh` `.bat` `.ps1` `.sql` |
| 📦 Others | Everything else |

---

## 🚀 Prerequisites & Installation

### Requirements

- **Python 3.11+** (3.11.x recommended; `.venv` is verified on Python 3.11.9)
- **Node.js 18+ & npm**

### Setup

```bash
# 1. Navigate to the v2.0 directory
cd "file-organizer-python/File Organizer 2.0"

# 2. Create and activate a Python virtual environment
python -m venv .venv
.venv\Scripts\activate       # Windows
# source .venv/bin/activate  # macOS / Linux

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Install frontend dependencies
cd frontend
npm install
cd ..
```

---

## ▶ How to Run

### Option 1 — Combined Startup (Recommended)

Starts both the FastAPI backend (`http://127.0.0.1:8000`) and the Vite dev server (`http://localhost:5173`):

```bash
python start.py
```

Then open **`http://localhost:5173`** in your browser.

### Option 2 — Run Backend & Frontend Separately

Terminal 1 (backend):

```bash
python main.py
```

Terminal 2 (frontend):

```bash
cd frontend
npm run dev
```

Then open **`http://localhost:5173`** in your browser.

---

## 🖱 How to Use

1. **Browse** — Select the folder you want to organize (toggle recursive scanning if desired).
2. **Analyze / Preview** — Inspect detected files, target categories, sizes, and duplicates without moving anything.
3. **Organize** — Move files into their respective category folders.
4. **Undo** — Restore files from the most recent organize run back to their original paths.
5. **Watch** — Toggle real-time folder monitoring to automatically organize new files as they arrive.

---

## 🔌 Backend API Endpoints

The FastAPI server (`server.py`) runs on `http://127.0.0.1:8000`:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/browse` | Open native Windows folder picker and return selected path |
| `POST` | `/api/analyze` | Scan folder (`folder`, `recursive`) and return preview files, stats, and category breakdown |
| `POST` | `/api/organize` | Organize files (`folder`, `recursive`) and record session for undo |
| `POST` | `/api/undo` | Undo the most recent organization session |
| `POST` | `/api/watch` | Start or stop watching a folder (`folder`) via `watchdog` |

---

## 📁 Project Structure

```text
File Organizer 2.0/
├── main.py                # Backend entry point (runs FastAPI via uvicorn)
├── start.py               # Combined launcher for FastAPI + Vite dev server
├── server.py              # FastAPI REST API server
├── folder_picker.py       # Native Windows folder dialog helper
├── organizer.py           # Core scanning & file-moving engine
├── categories.py          # Category → extension mapping & rule evaluation
├── duplicate_detector.py  # SHA-256 content hash & name-conflict detection
├── undo_manager.py        # Session-based undo with JSON persistence
├── file_monitor.py        # watchdog-based real-time folder watcher
├── logger.py              # Structured logging (log.txt + organizer_log.jsonl)
├── config_manager.py      # Settings persistence (~/.file_organizer/)
├── requirements.txt       # Python dependencies
├── frontend/              # React + Vite + TypeScript + Tailwind CSS UI
│   ├── src/
│   │   ├── App.tsx
│   │   ├── components/
│   │   ├── services/organizerApi.ts
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
├── README.md              # This file
└── .gitignore
```

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| Python 3.11+ | Backend language |
| FastAPI + Uvicorn + Pydantic | REST API server and request validation |
| React 18 + Vite + TypeScript | Web frontend |
| Tailwind CSS + lucide-react | Styling and icons |
| watchdog | Real-time file-system monitoring |
| hashlib / pathlib / shutil (stdlib) | SHA-256 duplicate detection and safe file operations |
| json (stdlib) | Undo history & config persistence |
| PyInstaller | Optional executable packaging |

> Note: `requirements.txt` also retains `PySide6`, `pywebview`, and `Pillow` for compatibility with earlier desktop experiments/utilities.

---

## 🔒 Safety Guarantees

- ✅ Files are **never deleted** automatically.
- ✅ Files are **never silently overwritten** — by default, name conflicts use `keep_both` auto-renaming (`filename_1.ext`).
- ✅ Every organization run is **undoable** — move records persist in `~/.file_organizer/undo_history.json` (up to 10 recent sessions).
- ✅ **Analyze / Preview** lets you inspect every planned move before organizing.
- ✅ Organizer skips its own category folders and generated files (`log.txt`, `organizer_log.jsonl`, `report.txt`) to prevent recursive re-organization.

---

## 👨‍💻 Author

**Abhijeet Pirankar**

## 📄 License

Licensed under the [MIT License](LICENSE).
