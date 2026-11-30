const activityForm = document.querySelector("#activityForm");

function suggestActivity(event) {
    event.preventDefault();

    const location = document.querySelector("#activityLocation").value;
    const budget = document.querySelector("#activityBudget").value;
    let suggestion = "";

    if (location === "on-campus" && budget === "free") {
        suggestion = "Join Gamecock Entertainment for weekly Tuesday Night Trivia at the Russell House.";
    } else if (location === "on-campus" && budget === "paid") {
        suggestion = "Attend on-campus events with Carolina Productions like movie nights, goat yoga, carnivals, and more.";
    } else if (location === "off-campus" && budget === "free") {
        suggestion = "Head over to Finlay Park for free outdoor live music concerts or group workout sessions with the community.";
    } else if (location === "off-campus" && budget === "paid") {
        suggestion = "Check out USC's Thursday After Dark for late night entertainment at fun venues off-campus.";
    } else {
        suggestion = "Please choose a location and a budget.";
    }
    document.querySelector("#activityResult").textContent = suggestion;
}
if (activityForm) {
    activityForm.addEventListener("submit", suggestActivity);
}