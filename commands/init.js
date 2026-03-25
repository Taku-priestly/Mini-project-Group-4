const chalk = require("chalk");
const { writePackage } = require("../utils/file");

module.exports = () => {
  writePackage({ name: "mini-project-group-4", version: "1.0.0", dependencies: {} });
  console.log(chalk.green("✔ Project initialized"));
};