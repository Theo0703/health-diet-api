const resultsDiv = document.getElementById("results");
const rawData = sessionStorage.getItem("dietPlanData");

if (!rawData) {
  resultsDiv.innerHTML = `
    <p>No diet plan found yet.</p>
    <p><a href="diet-plan-calculator.html">Go to the calculator</a> to generate one.</p>
  `;
} else {
  const data = JSON.parse(rawData);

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
}
