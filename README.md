# Health & Diet API

A FastAPI backend that calculates BMR, TDEE, and personalized daily caloric/macro needs using the Mifflin-St Jeor equation,
then builds a 3-meal daily plan (Breakfast, Lunch, Dinner) filtered by user allergies and dislikes.

## Tech Stack
- **Backend:** Python, FastAPI, Pydantic, Uvicorn
- **Frontend:** HTML, CSS, JavaScript (coming next)

## How to Run Locally
```bash
python -m uvicorn backend.main:app --port 8001
