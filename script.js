import { intervalToDuration } from "https://cdn.jsdelivr.net/npm/date-fns@3.6.0/+esm";
const appForm = document.querySelector(".app-form");

const dayInput = document.querySelector(".day-input");
const dayInputLabel = document.querySelector(".day-input-label");
const dayErrBox = document.getElementById("day-err");
const dayAgeEl = document.querySelector(".day-age");

const monthInput = document.querySelector(".month-input");
const monthInputLabel = document.querySelector(".month-input-label");
const monthErrBox = document.getElementById("month-err");
const monthAgeEl = document.querySelector(".month-age");

const yearInput = document.querySelector(".year-input");
const yearInputLabel = document.querySelector(".year-input-label");
const yearErrBox = document.getElementById("year-err");
const yearAgeEl = document.querySelector(".year-age");

function setInputUi([inputLabel, input, errBox]) {
  inputLabel.classList.remove("err-txt");
  input.classList.remove("err-input");
  errBox.textContent = "";
  errBox.classList.remove("visible");
}

function showInputError([inputLabel, input, errBox], message) {
  inputLabel.classList.add("err-txt");
  input.classList.add("err-input");
  errBox.textContent = message;
  errBox.classList.add("visible");
}

const dayElementList = [dayInputLabel, dayInput, dayErrBox];
const monthElementList = [monthInputLabel, monthInput, monthErrBox];
const yearElementList = [yearInputLabel, yearInput, yearErrBox];

function checkFillInputFields() {
  const emptyErrorMessage = "This Field is Required";

  let isEmpty;

  if (dayInput.value === "") {
    showInputError(dayElementList, emptyErrorMessage);
    isEmpty = true;
  } else {
    setInputUi(dayElementList);
    isEmpty = false;
  }

  if (Number(monthInput.value) === 0) {
    showInputError(monthElementList, emptyErrorMessage);

    isEmpty = true;
  } else {
    setInputUi(monthElementList);
    isEmpty = false;
  }

  if (Number(yearInput.value) === 0) {
    showInputError(yearElementList, emptyErrorMessage);

    isEmpty = true;
  } else {
    setInputUi(yearElementList);
    isEmpty = false;
  }

  return isEmpty;
}

function checkVaildInputFields() {
  const daysInMonth = {
    1: 31,
    2: 28,
    3: 31,
    4: 30,
    5: 31,
    6: 30,
    7: 31,
    8: 31,
    9: 30,
    10: 31,
    11: 30,
    12: 31,
  };

  const errMessage = "Must be a vaild ";
  let yearIsValid;
  let monthIsValid;
  let dayIsValid;

  const currentYear = new Date().getFullYear();
  if (Number(yearInput.value) > currentYear || Number(yearInput.value) < 1945) {
    showInputError(yearElementList, errMessage + "Year");
    yearIsValid = false;
  } else {
    setInputUi(yearElementList);
    yearIsValid = true;
  }

  if (Number(monthInput.value) <= 0 || Number(monthInput.value) > 12) {
    showInputError(monthElementList, errMessage + "Month");
    monthIsValid = false;
  } else {
    setInputUi(monthElementList);
    monthIsValid = true;
  }

  if (
    Number(dayInput.value) <= 0 ||
    Number(dayInput.value) > daysInMonth[Number(monthInput.value)]
  ) {
    showInputError(dayElementList, errMessage + "Day");
    dayIsValid = false;
  } else {
    setInputUi(dayElementList);
    dayIsValid = true;
  }

  return dayIsValid && yearIsValid && monthIsValid;
}

function checkInputFileds() {
  checkFillInputFields();

  const isEmpty = checkFillInputFields();

  if (isEmpty) return;

  checkVaildInputFields();
  const isDateValid = checkVaildInputFields();
  return isDateValid && !isEmpty;
}

appForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const isValid = checkInputFileds();

  if (!isValid) return;

  const result = intervalToDuration({
    start: new Date(
      Number(yearInput.value),
      Number(monthInput.value),
      Number(dayInput.value),
    ),
    end: new Date(),
  });

  dayAgeEl.textContent = Math.abs(result.days) || 0;
  monthAgeEl.textContent = Math.abs(result.months) || 0;
  yearAgeEl.textContent = Math.abs(result.years) || 0;
});
