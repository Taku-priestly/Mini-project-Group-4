const fs = require("fs");

function readPackage() {
  if (!fs.existsSync("package.json")) return null;
  return JSON.parse(fs.readFileSync("package.json"));
}

function writePackage(data) {
  fs.writeFileSync("package.json", JSON.stringify(data, null, 2));
}

module.exports = { readPackage, writePackage };
