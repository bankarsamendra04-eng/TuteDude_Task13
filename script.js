// Four predefined variables to demonstrate the original assignment requirements
const sampleNumberOne = 5;
const sampleNumberTwo = 10;
const sampleNumberThree = 7;
const sampleNumberFour = 12;

// DOM elements for interactive checking
const checkerForm = document.getElementById("checkerForm");
const numberInput = document.getElementById("numberInput");
const resultBox = document.getElementById("resultBox");

/**
 * Determines whether a given integer is even or odd using an if-else statement
 * and logs the required message to the browser console.
 * @param {number} number - A valid integer to check.
 * @returns {string} "EVEN" or "ODD"
 */
function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    console.log("The number " + number + " is even.");
    return "EVEN";
  } else {
    console.log("The number " + number + " is odd.");
    return "ODD";
  }
}

/**
 * Displays a message inside the result box with an appropriate status class.
 * @param {string} message - The message to display.
 * @param {string} statusClass - CSS class ("result-even", "result-odd", or "result-error").
 */
function showResult(message, statusClass) {
  resultBox.className = "result-box " + statusClass;
  resultBox.innerHTML = "<p>" + message + "</p>";
}

/**
 * Validates the user's input and checks if the entered integer is even or odd.
 * @param {Event} event - Form submit event.
 */
function handleFormSubmit(event) {
  event.preventDefault();

  const rawValue = numberInput.value.trim();

  if (rawValue === "") {
    showResult("Please enter a number before checking.", "result-error");
    return;
  }

  const parsedNumber = Number(rawValue);

  if (!Number.isFinite(parsedNumber) || !Number.isInteger(parsedNumber)) {
    showResult(
      "Invalid input. Please enter a whole number (integer) without decimals or letters.",
      "result-error"
    );
    return;
  }

  const result = checkEvenOrOdd(parsedNumber);

  if (result === "EVEN") {
    showResult(
      "The number <strong>" + parsedNumber + "</strong> is <span class=\"result-badge\">EVEN</span>.",
      "result-even"
    );
  } else {
    showResult(
      "The number <strong>" + parsedNumber + "</strong> is <span class=\"result-badge\">ODD</span>.",
      "result-odd"
    );
  }
}

// Run the initial console checks for the four predefined variables
checkEvenOrOdd(sampleNumberOne);
checkEvenOrOdd(sampleNumberTwo);
checkEvenOrOdd(sampleNumberThree);
checkEvenOrOdd(sampleNumberFour);

// Listen for form submission so users can check multiple numbers without refreshing
checkerForm.addEventListener("submit", handleFormSubmit);
