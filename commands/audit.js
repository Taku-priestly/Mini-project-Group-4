const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = () => {
  exec("npm audit", (err, stdout) => {
    console.log(chalk.cyan(stdout));
  });
};
