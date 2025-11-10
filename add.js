// Import the 'fs' module
const fs = require("fs");

// === 1. CREATE or WRITE to a file ===
// If file doesn’t exist, it will be created. If it exists, content will be replaced.
fs.writeFile("example.txt", "This is the initial content.\n", (err) => {
  if (err) {
    console.error("Error writing file:", err);
    return;
  }
  console.log("File created and written successfully.");

  // === 2. READ the file ===
  fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      return;
    }
    console.log("File content:\n", data);

    // === 3. APPEND data to the file ===
    fs.appendFile("example.txt", "This line was appended.\n", (err) => {
      if (err) {
        console.error("Error appending file:", err);
        return;
      }
      console.log("Text appended successfully.");

      // === 4. READ again to confirm append ===
      fs.readFile("example.txt", "utf8", (err, newData) => {
        if (err) {
          console.error("Error reading file after append:", err);
          return;
        }
        console.log("Updated file content:\n", newData);

        // === 5. DELETE the file ===
        fs.unlink("example.txt", (err) => {
          if (err) {
            console.error("Error deleting file:", err);
            return;
          }
          console.log("File deleted successfully.");
        });
      });
    });
  });
});
