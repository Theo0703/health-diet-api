
from pydantic import BaseModel
class UserData(BaseModel):
    age: int
    weight: float
    height: float
    gender: str #male or female
    activity_level: str #sedentary, lightly active, moderately active, very active, extra active
    goal: str #lose weight, maintain weight, gain weight
    allergies: list[str] = [] #list of allergies, optional
    dislikes: list[str] = [] #list of dislikes, optional