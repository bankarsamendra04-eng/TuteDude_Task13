# Even or Odd Number Checker

A beginner-friendly JavaScript project that checks whether a given integer is **EVEN** or **ODD** using the modulo operator (`%`) and an `if-else` statement. It logs results to the browser console and provides an interactive interface to test numbers directly on the page.

## Objective

Create a JavaScript program that:
1. Uses four predefined number variables and checks each one on page load.
2. Uses an `if-else` statement with the modulo operator (`%`) to determine if a number is even or odd.
3. Outputs the result using `console.log()`.
4. Allows users to enter positive integers, negative integers, or zero in a clean web interface and check multiple numbers without refreshing the page.

## Technologies Used

- **HTML5** (semantic structure and accessible form controls)
- **CSS3** (responsive layout and clean styling)
- **Vanilla JavaScript** (DOM interaction, input validation, `if-else` logic, and `console.log()`)

## Project Folder Structure

```text
Even-Odd-Checker/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How the Even/Odd Checking Logic Works

An **even number** divides evenly by `2` with no remainder (such as `-8`, `0`, `10`, `12`).  
An **odd number** leaves a remainder when divided by `2` (such as `-5`, `5`, `7`).

### The Modulo Operator (`%`)

The modulo operator (`%`) returns the remainder of a division operation:
- `10 % 2` equals `0` (even)
- `5 % 2` equals `1` (odd)
- `0 % 2` equals `0` (even)
- `-8 % 2` equals `-0` (which equals `0` in JavaScript, so it is even)
- `-5 % 2` equals `-1` (not `0`, so it is odd)

### How the `if-else` Statement Determines the Result

```js
function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    console.log("The number " + number + " is even.");
    return "EVEN";
  } else {
    console.log("The number " + number + " is odd.");
    return "ODD";
  }
}
```

## How to Open and Run the Project

1. Open the `Even-Odd-Checker` folder.
2. Double-click `index.html` to open it in any modern web browser.
3. Type a whole number into the input field and click **Check Number** (or press `Enter`).
4. To view `console.log()` output, press `F12` (or right-click and select **Inspect**) and open the **Console** tab.

## Expected Console Output

On initial page load, the four predefined variables (`5`, `10`, `7`, `12`) produce:

```text
The number 5 is odd.
The number 10 is even.
The number 7 is odd.
The number 12 is even.
```

Each time you check a valid number in the form, a matching `console.log()` message is also printed.

## Basic Testing Instructions

Test the following inputs in the web interface:

| Input | Expected Result |
|---|---|
| `5` | ODD |
| `10` | EVEN |
| `0` | EVEN |
| `7` | ODD |
| `12` | EVEN |
| `-5` | ODD |
| `-8` | EVEN |
| *(empty)* | Validation error asking for a number |
| `4.5` | Validation error asking for a whole number (integer) |
