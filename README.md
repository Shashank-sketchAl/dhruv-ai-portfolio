# SnapRecall

Your personal AI-powered screenshot memory. Upload screenshots, and SnapRecall reads the text in them, sorts them into categories and helps you find them again. It runs on your own computer.

## Features

- **Upload** PNG, JPG, JPEG or WEBP screenshots (up to 10 MB)
- **Text extraction (OCR)** for English text, using EasyOCR
- **Keyword search** across file names and extracted text
- **Semantic search** by meaning (top 5 matches)
- **Automatic categories:** Programming, Study, Career, Projects and General
- **Manage** screenshots: preview, change category or delete

## Tech stack

Python, Flask, SQLite, EasyOCR and Sentence Transformers (`all-MiniLM-L6-v2`).

## Getting started

```bash
git clone https://github.com/Shashank-sketchAl/SnapRecall.git
cd SnapRecall
python -m venv venv
```

Activate the environment:

```bash
venv\Scripts\Activate.ps1     # Windows PowerShell
source venv/bin/activate      # macOS / Linux
```

Install and run:

```bash
pip install -r requirements.txt
python app.py
```

Open <http://127.0.0.1:5000>.

The AI models are downloaded on first use, so you need an internet connection and the first upload takes longer. OCR runs on the CPU and large screenshots can be slow.

## Settings

All are optional environment variables.

| Variable | Purpose |
|---|---|
| `SNAPRECALL_PASSWORD` | Require a password (any username works) |
| `SECRET_KEY` | Fixed session key; random on each start if unset |
| `FLASK_DEBUG` | Set to `1` for debugging during local development only |

## Project structure

```
app.py                    Routes and security checks
database/db.py            SQLite storage
ml/                       OCR, embeddings, categories and search
templates/, static/       Web interface
index_existing.py         Rebuild search embeddings for saved screenshots
categorize_existing.py    Re-categorize saved screenshots
```

Note: `categorize_existing.py` overwrites categories you changed by hand.

## Your data

- Images: `uploads/screenshots/`
- Extracted text and categories: `database/snaprecall.db`

Both are excluded from Git, so back them up yourself. They are **not encrypted**; avoid uploading passwords, OTPs or ID documents.

## Limitations

SnapRecall is built for single-user, local use. It has no user accounts and is not ready for a public server.
