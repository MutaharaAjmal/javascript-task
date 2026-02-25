// ==========Try / Catch ==============

// The try Statement
// In JavaScript, the try statement is used to handle errors (also called exceptions) that may occur during code execution - without stopping the entire program.

// The try statement works together with catch.

// Sometimes it works with finally.

// And sometimes it works with throw.

try {
  // Code that may cause an error
} catch (error) {
  // Code to handle the error
} finally {
  // Code that always runs, no matter what
}

// ============Debugging techniques ==========
// 1. console.log()
// 2. Browser Debugger (Sources Tab) inspect elelmen
// 3. debugger keyword  // Browser automatically yahan code rok dega
// 4. Network Tab (For API Debugging)
// 5. try...catch
// Code Debugging
// Programming code might contain syntax errors, or logical errors.

// Many of these errors are difficult to diagnose.

// Often, when programming code contains errors, nothing will happen. There are no error messages, and you will get no indications where to search for errors.

// Searching for (and fixing) errors in programming code is called code debugging.
// Debugging is the process of testing, finding, and reducing bugs (errors) in computer programs.
// The first known computer bug was a real bug (an insect) stuck in the electronics.

// Debugging is the process of testing, finding, and reducing bugs (errors) in computer programs. It involves:

// Identifying errors (syntax, runtime, or logical errors).
// Using debugging tools to analyze code execution.
// Implementing fixes and verifying correctness.
// Types of Errors in JavaScript
// Syntax Errors: Issues with incorrect syntax, preventing execution.

// console.log("Hello); // SyntaxError: missing closing quote
