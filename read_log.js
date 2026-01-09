const fs = require('fs');
try {
  // Try reading as UTF-16LE (PowerShell default)
  const content = fs.readFileSync('build_error.log', 'utf16le');
  console.log(content);
} catch (e) {
  try {
     const content = fs.readFileSync('build_error.log', 'utf8');
     console.log(content);
  } catch (e2) {
     console.error("Could not read file:", e2);
  }
}
