
from backend.user_data import UserData
from backend.meals import MEALS
from backend.user_data import UserData
#Dict for activity level multipliers
ACTIVITY_MULTIPLIERS = {
    "sedentary": 1.2,
    "lightly active": 1.375,
    "moderately active": 1.55,
    "very active": 1.725,
    "extra active": 1.9
}
#Dict for goal adjustments
GOAL_ADJUSTMENTS = {
    "male":{
    "lose weight": -300,
    "maintain weight": 0,
    "gain weight": 300,
    },
    "female":{
    "lose weight": -200,
    "maintain weight": 0,
    "gain weight": 200,
    }
}
def calculate_calories(user: UserData):
    gender = user.gender.lower()
    goal = user.goal.lower()
    #BMR (Basal Metabolic Rate) calculation using Mifflin-St Jeor Equation
    if user.gender.lower() == "male":
        bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age + 5
    elif user.gender.lower() == "female":
        bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age - 161
    #Calculate TDEE (Total Daily Energy Expenditure)
    multiplier = ACTIVITY_MULTIPLIERS.get(user.activity_level.lower(), 1.2)
    tdee = bmr * multiplier
    #Calculate caloric needs based on goal
    gender_goal = GOAL_ADJUSTMENTS.get(gender, {})
    adjustment = gender_goal.get(goal, 0)
    caloric_needs = tdee + adjustment
    return bmr,tdee,caloric_needs

def calculate_macronutrients(caloric_needs: float):
    #Macronutrient distribution(protein 30%, carbs 50%, fats 20%)
    protein = caloric_needs * 0.3/4 # grams of protein (4 calories per gram)
    carbs = caloric_needs * 0.5/4 # grams of carbs (4 calories per gram)
    fats = caloric_needs * 0.2/9 # grams of fats (9 calories per gram)
    return protein, carbs, fats

def filter_meals(user: UserData):
    #Filter meals based on allergies
    safe_meals = []
    for meal in MEALS:
        has_allergy = False
        for allergy in meal["alergies"]:
            if allergy in user.allergies:
                has_allergy = True
                break
        has_dislike = False
        for dislike in user.dislikes:
            if dislike.lower() in meal["name"].lower():
                has_dislike = True
                break
        if has_allergy == False and has_dislike == False:
            safe_meals.append(meal)
    return safe_meals

def build_daily_plan(safe_meals: list, caloric_needs: float):
    #Build a daily meal plan based on caloric needs and safe meals
    daily_plan = []
    total_calories = 0
    breakfast = []
    lunch = []
    dinner = []
    smallest_calorie_difference = float('inf')
    for meal in safe_meals:
        if meal["type"] == "Breakfast":
            breakfast.append(meal)
        elif meal["type"] == "Lunch":
            lunch.append(meal)
        elif meal["type"] == "Dinner":
            dinner.append(meal)
    for b in breakfast:
        for l in lunch:
            for d in dinner:
                colaries = b["calories"] + l["calories"] + d["calories"]
                calorie_difference = abs(caloric_needs - colaries)
                if calorie_difference < smallest_calorie_difference:
                    smallest_calorie_difference = calorie_difference
                    daily_plan = [b, l, d]
                    total_calories = colaries
    return daily_plan, total_calories