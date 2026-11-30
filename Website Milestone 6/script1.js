console.log("Java");

function toggleAnswer(event) {
    const button = event.currentTarget;
    const answerId = button.getAttribute("aria-controls");
    const answer = document.getElementById(answerId);
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    answer.hidden = isExpanded;
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.querySelector("span").textContent = isExpanded ? "+" : "-";
}

document.querySelectorAll(".faq-question").forEach(function(button) {
    button.addEventListener("click", toggleAnswer);
});