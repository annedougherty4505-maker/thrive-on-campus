console.log("Java");

function filterEvents() {
    const selectedCategory = document.querySelector("#eventFilter").value;
    const events = document.querySelectorAll(".event-card");

    events.forEach(function(eventCard) {
        const category = eventCard.dataset.category;

        if (selectedCategory === "all" || selectedCategory === category) {
            eventCard.hidden = false;
        } else {
            eventCard.hidden = true;
        }
    });
}

const eventFilter = document.querySelector("#eventFilter");

if (eventFilter) {
    eventFilter.addEventListener("change", filterEvents);
    filterEvents();
}