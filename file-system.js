const fs = require('fs');

// Step 1: Create a file named "welcome.txt" containing "Hello Node"
fs.writeFileSync('welcome.txt', 'Hello Node');
console.log('welcome.txt created successfully!');

// Step 2: Read and console.log data from welcome.txt
fs.readFile('welcome.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('File Content:', data);
});