const API_URL = "http://127.0.0.1:8000/diet-plan";

const form = document.getElementById("diet-form");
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

    // Save the response and jump to the weekly plan page
    sessionStorage.setItem("dietPlanData", JSON.stringify(data));
    window.location.href = "weekly-plan-diet-list.html";
  } catch (err) {
    alert("Could not reach the API. Make sure Uvicorn is running on port 8000.");
  }
});

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    form.reset();
  });
}
