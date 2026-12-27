const fs = require("fs");
const pkg = require("./package.json");
const filename = "assets/js/main.min.js";
const padStart = str => ("0" + str).slice(-2);
const dateObj = new Date();
const date = `${dateObj.getFullYear()}-${padStart(
  dateObj.getMonth() + 1
)}-${padStart(dateObj.getDate())}`;
const banner = `/*!
 * MS Jekyll Theme ${pkg.version} by ${pkg.author}
 * Copyright 2021-${dateObj.getFullYear()} Dr. Mohammad Shamshad - shamshad.in | @shamshadM
 * Licensed under ${pkg.license}
 */
`;

try {
  const script = fs.readFileSync(filename);
  const head = script.toString("utf8", 0, 512);
  const hasBanner =
    head.startsWith("/*!") ||
    head.startsWith("/**") ||
    head.includes("MS Jekyll Theme");

  if (!hasBanner) {
    fs.writeFileSync(filename, banner + script);
  }
} catch (error) {
  console.error(`banner.js: failed to read or write ${filename}: ${error.message}`);
  process.exitCode = 1;
}
