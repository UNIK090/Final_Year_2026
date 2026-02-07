# Project Run Plan

## Project Understanding
This is a Medical Diagnosis AI application with:
- **Backend**: FastAPI server with ML models (diabetes, heart, Parkinson's prediction)
- **Frontend**: React 18 application with multiple pages

## Steps to Run

### Step 1: Start the Backend Server
```bash
cd backend
# Create virtual environment if not exists
python3 -m venv venv
source venv/bin/activate  # On Mac/Linux
pip install -r requirements.txt
uvicorn server:app --reload --port 8000
```

### Step 2: Start the Frontend Server
```bash
cd frontend
npm install
npm start
```

## Ports
- Backend: http://localhost:8000
- Frontend: http://localhost:3000

## Current Status
- Backend dependencies need to be installed
- Frontend dependencies need to be installed

