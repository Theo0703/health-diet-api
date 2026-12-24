const API_URL = "http://127.0.0.1:8000/diet-plan";

const form = document.getElementById("diet-form");
const resultsDiv = document.getElementById("results");
const resetBtn = document.getElementById("reset-btn");

const toList = (str) =>
  str
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    age: Number(document.getElementById("age").value),
    weight: Number(document.getElementById("weight").value),
    height: Number(document.getElementById("height").value),
    gender: document.getElementById("gender").value,
    activity_level: document.getElementById("activity_level").value,
    goal: document.getElementById("goal").value,
    allergies: toList(document.getElementById("allergies").value),
    dislikes: toList(document.getElementById("dislikes").value),
  };

  resultsDiv.classList.remove("hidden");
  resultsDiv.innerHTML = "<p>Calculating...</p>";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const data = await response.json();

    // Weekly plan is a list of { day, meals, total_calories }
    const weeklyHtml = (data["Weekly Plan"] || [])
      .map((dayItem) => {
        const dayMeals = (dayItem.meals || [])
          .map((meal) => {
            const ingredients = Object.entries(meal.ingredients || {})
              .map(([item, grams]) => `${item}: ${grams}g`)
              .join(", ");

            return `
              <div class="meal-card">
                <strong>${meal.type}:</strong> ${meal.name} (${meal.calories} kcal)<br />
                <small>P: ${meal.protein}g · C: ${meal.carbs}g · F: ${meal.fats}g</small><br />
                <small class="ingredients"><em>Ingredients:</em> ${ingredients || "Not specified"}</small>
              </div>
            `;
          })
          .join("");

        return `
          <div class="day-block">
            <h4>${dayItem.day} — ${dayItem.total_calories} kcal</h4>
            ${dayMeals || "<p>No matching 3-meal combo found.</p>"}
          </div>
        `;
      })
      .join("");

    // Grocery list is { ingredient: total_grams }
    const groceryHtml = Object.entries(data["Grocery List (grams)"] || {})
      .map(([item, grams]) => `<li><strong>${item}:</strong> ${grams}g</li>`)
      .join("");

    resultsDiv.innerHTML = `
      <h2>Your Daily Targets</h2>
      <p><strong>BMR:</strong> ${data["BMR"]} kcal | <strong>TDEE:</strong> ${data["TDEE"]} kcal</p>
      <p><strong>Caloric Needs:</strong> ${data["Caloric Needs"]} kcal</p>
      <p>
        <strong>Macros:</strong>
        Protein ${data["Macronutrients"]["Protein"]}g ·
        Carbs ${data["Macronutrients"]["Carbs"]}g ·
        Fats ${data["Macronutrients"]["Fats"]}g
      </p>

      <h3>Weekly Grocery List</h3>
      <ul class="grocery-list">${groceryHtml || "<li>No ingredients listed.</li>"}</ul>

      <h3>7-Day Meal Plan</h3>
      ${weeklyHtml}
    `;
  } catch (err) {
    resultsDiv.innerHTML =
      '<p class="error">Could not reach the API. Make sure Uvicorn is running on port 8000.</p>';
  }
});

resetBtn.addEventListener("click", () => {
  form.reset();
  resultsDiv.classList.add("hidden");
  resultsDiv.innerHTML = "";
});
