# Smart Traffic AI — Local Development

This repository contains a Next.js web app and some Python ML tooling (model and training scripts).

Quick start (frontend)

1. Install Node dependencies

```powershell
npm install
```

2. Start the dev server

```powershell
npm run dev
# or if using pnpm: pnpm install && pnpm dev
```

The app runs on `http://localhost:3000` (or `3001` if configured).

Quick start (ML / training)

1. Create a Python virtual environment and activate it

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

2. Install Python dependencies

```powershell
pip install -r requirements.txt
# or: pip install -r ml/requirements.txt
```

3. Run training

```powershell
python ml/train.py
```

What you should NOT commit

- `node_modules/`, `.next/`, `out/`, `dist/`, `build/`
- Any `.env*` files (secrets)
- Python virtual envs: `venv/`, `.venv/`, `ENV/`
- Large model artifacts and datasets: `ml/models/`, `ml/data/`, `data/`, `*.onnx`, `*.pt`, `*.pkl`

How to untrack files already committed

1. Add or update `.gitignore` (already done).
2. Remove tracked files from the index (safe - files stay locally):

```powershell
git rm -r --cached node_modules .next out build dist ml/models ml/data data
git rm -r --cached .env*
git add .gitignore
git commit -m "chore: add .gitignore and untrack build/artifact files"
```

If you have large files committed in history and need to remove them, use `git filter-repo` or the BFG repo cleaner. This rewrites history and requires coordination with collaborators.

Optional: Use Git LFS to store model binaries:

```powershell
git lfs install
git lfs track "ml/models/*"
git add .gitattributes
```

Contact

If you want me to run the cleanup commands or detect large files currently tracked, tell me and I will run a scan and/or execute the cleanup commands in your terminal.
   