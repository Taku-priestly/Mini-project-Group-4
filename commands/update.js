const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = () => {
  exec("npm update", () => {
    console.log(chalk.green("Dependencies updated"));
  });
};