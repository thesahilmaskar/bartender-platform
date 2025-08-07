// utils/fileUtils.js
const fs = require('fs').promises;
const path = require('path');

// Helper to read a JSON file and parse it
async function readJSON(fileName) {
  const filePath = path.join(__dirname, '..', 'data', fileName);
  try {
    const jsonData = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(jsonData || '{}');
  } catch (err) {
    // If file does not exist or is empty, return empty object/array
    return {};
  }
}

// Helper to write a JavaScript object/array to a JSON file
async function writeJSON(fileName, data) {
  const filePath = path.join(__dirname, '..', 'data', fileName);
  // Write with indentation for readability
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = { readJSON, writeJSON };
