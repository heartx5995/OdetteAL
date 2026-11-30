const dateLabel = document.getElementById("date-label");

const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "short",
    day: "numeric"
}).format(new Date());
dateLabel.textContent = `YOUR GARAGE • ${today.toUpperCase()}`;
