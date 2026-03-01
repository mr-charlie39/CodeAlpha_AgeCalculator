const form = document.getElementById("age-form");
const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

const message = document.getElementById("message");
const result = document.getElementById("result");
const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function validateDate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return "Please enter valid numbers for day, month, and year.";
  }

  if (year < 1900) {
    return "Year must be 1900 or later.";
  }

  if (month < 1 || month > 12) {
    return "Month must be between 1 and 12.";
  }

  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    return `Day must be between 1 and ${maxDay} for the selected month.`;
  }

  const birthDate = new Date(year, month - 1, day);
  const today = new Date();
  const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (birthDate > todayDateOnly) {
    return "Date of birth cannot be in the future.";
  }

  return "";
}

function calculateAge(day, month, year) {
  const today = new Date();

  let years = today.getFullYear() - year;
  let months = today.getMonth() + 1 - month;
  let days = today.getDate() - day;

  if (days < 0) {
    months -= 1;

    const previousMonthDays = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();

    days += previousMonthDays;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

function renderAge(age) {
  yearsEl.textContent = age.years;
  monthsEl.textContent = age.months;
  daysEl.textContent = age.days;

  result.classList.add("show");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = Number.parseInt(dayInput.value, 10);
  const month = Number.parseInt(monthInput.value, 10);
  const year = Number.parseInt(yearInput.value, 10);

  const error = validateDate(day, month, year);
  if (error) {
    message.textContent = error;
    result.classList.remove("show");
    return;
  }

  message.textContent = "";
  const age = calculateAge(day, month, year);
  renderAge(age);
});
