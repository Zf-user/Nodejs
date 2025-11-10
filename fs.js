// Import the built-in 'fs' module for file operations
const fs = require("fs");

// Import 'readline' module to take input from the console
const readline = require("readline");

// Create an interface for input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Ask user for input
rl.question("Enter some text to save in file: ", (inputText) => {
  // Write input to a file
  fs.writeFile("output.txt", inputText, (err) => {
    if (err) {
      console.error("❌ Error writing to file:", err);
    } else {
      console.log("✅ Text saved successfully to output.txt");
    }
    rl.close(); // Close the input stream
  });
});
