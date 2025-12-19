const daysContainer = document.getElementById("days");
const monthYear = document.getElementById("monthYear");
const fullDate = document.getElementById("fullDate");

const date = new Date(2025, 11, 19); // December 19, 2025

const monthNames = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

monthYear.textContent = monthNames[date.getMonth()].toUpperCase();
fullDate.textContent = date.toDateString();

const year = date.getFullYear();
const month = date.getMonth();
const today = date.getDate();

// First day of month (Mon based)
let firstDay = new Date(year, month, 1).getDay();
firstDay = firstDay === 0 ? 6 : firstDay - 1;

const totalDays = new Date(year, month + 1, 0).getDate();

// Empty slots
for (let i = 0; i < firstDay; i++) {
  daysContainer.appendChild(document.createElement("span"));
}

// Days
for (let d = 1; d <= totalDays; d++) {
  const day = document.createElement("span");
  day.textContent = d;

  if (d === today) {
    day.classList.add("active");
  }

  daysContainer.appendChild(day);
}
