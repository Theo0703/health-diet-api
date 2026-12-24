from fastapi import FastAPI
from backend.meals import MEALS
from backend.user_data import UserData
from backend.services import (
    build_grocery_list, 
    calculate_calories, 
    calculate_macronutrients, 
    filter_meals, 
    build_weekly_plan,
    build_grocery_list
)
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def home():
     return {"message": "Health App & TDEE API is running!"}
@app.post("/diet-plan")
def diet_plan(user: UserData):
    bmr, tdee, caloric_needs = calculate_calories(user)
    protein, carbs, fats = calculate_macronutrients(caloric_needs)
    safe_meals = filter_meals(user)
    weekly_plan = build_weekly_plan(safe_meals, caloric_needs)
    grocery_list = build_grocery_list(weekly_plan)
    return {
        "BMR": round(bmr, 2),
        "TDEE": round(tdee, 2),
        "Caloric Needs": round(caloric_needs, 2),
        "Macronutrients": {
            "Protein": round(protein, 2),
            "Carbs": round(carbs, 2),
            "Fats": round(fats, 2)
            },
        "Allergies": user.allergies,
        "Safe Meals": safe_meals,
        "Weekly Plan": weekly_plan,
        "Grocery List (grams)": grocery_list,
    }
