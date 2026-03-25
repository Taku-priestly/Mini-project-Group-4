const chalk = require("chalk");
const { readPackage } = require("../utils/file.js");

module.exports = () => {
  const data = readPackage();
  if (!data) return console.log(chalk.red("No project found"));

  console.log(chalk.yellow("Dependencies:"));

  const deps = data.dependencies || {};
  for (let d in deps) {
    console.log(chalk.green(`- ${d}`));
  }
};