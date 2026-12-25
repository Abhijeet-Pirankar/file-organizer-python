# Advanced Python File Organizer

Automated file management tools built with Python that sort files into categorized folders based on their extensions.

This repository contains two versions:

- **`File Organizer 2.0/` (Recommended — Modern App)** — Full-featured application with a **FastAPI** Python backend and a **React + Vite + TypeScript + Tailwind CSS** frontend.
- **`file_organizer.py` (Legacy — Simple CLI)** — Standalone command-line script using only the Python standard library.

---

## Repository Structure

```text
file-organizer-python/
├── file_organizer.py        # Legacy simple CLI organizer (stdlib only)
├── File Organizer 2.0/      # Modern FastAPI + React/Vite application
│   ├── main.py              # FastAPI backend entry point
│   ├── start.py             # Combined backend + frontend startup script
│   ├── server.py            # FastAPI REST API server
│   ├── organizer.py         # Core scanning and organizing engine
│   ├── frontend/            # React + Vite + TypeScript UI
│   ├── requirements.txt     # Python dependencies
│   └── README.md            # Detailed v2.0 documentation
├── .github/workflows/       # CI workflow
├── LICENSE                  # MIT License
└── README.md                # This file
```

---

## Quick Start

### Modern App — File Organizer 2.0 (FastAPI + React)

See [File Organizer 2.0/README.md](File%20Organizer%202.0/README.md) for full documentation.

```bash
cd "File Organizer 2.0"

# Install Python dependencies (Python 3.11+ recommended)
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # macOS / Linux
pip install -r requirements.txt

# Install frontend dependencies
cd frontend
npm install
cd ..

# Run both backend and frontend together
python start.py
```

Then open `http://localhost:5173`.

### Legacy CLI — `file_organizer.py`

```bash
python file_organizer.py
```

Enter a folder path when prompted. It creates category folders, moves files (auto-renaming on name conflicts), prints summary statistics, and writes `log.txt` (in the working directory) and `report.txt` (in the organized folder).

Supported categories in the legacy CLI:

- **Images** (`.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`)
- **PDFs** (`.pdf`)
- **Videos** (`.mp4`, `.mkv`, `.avi`, `.mov`)
- **Docs** (`.docx`, `.txt`, `.pptx`, `.xlsx`)
- **Music** (`.mp3`, `.wav`)
- **Archives** (`.zip`, `.rar`, `.7z`)
- **Programs** (`.exe`, `.msi`)
- **Code** (`.py`, `.html`, `.css`, `.js`, `.java`, `.cpp`)
- **Others** (everything else)

---

## Author

**Abhijeet Sanjay Pirankar**

## License

Licensed under the [MIT License](LICENSE).
