const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = (pkg) => {
  if (!pkg) return console.log(chalk.red("Enter package name"));

  exec(`npm uninstall ${pkg}`, () => {
    console.log(chalk.green(pkg + " removed"));
  });
};