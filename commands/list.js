// const { readPackage } = require("../utils/file");

// module.exports = () => {
//   const data = readPackage();

//   if (!data) {
//     console.log("No project found");
//     return;
//   }

//   console.log("Installed Dependencies:");

//   const deps = data.dependencies || {};

//   if (Object.keys(deps).length === 0) {
//     console.log("No dependencies installed");
//     return;
//   }

//   for (let key in deps) {
//     console.log(`${key} : ${deps[key]}`);
//   }
// };

const chalk = require("chalk");
const { readPackage } = require("../utils/file");

module.exports = () => {
  const data = readPackage();
  if (!data) return console.log(chalk.red("No project found"));

  console.log(chalk.yellow("Dependencies:"));

  const deps = data.dependencies || {};
  for (let d in deps) {
    console.log(chalk.green(`- ${d}`));
  }
};