// const { exec } = require("child_process");
// const { readPackage, writePackage } = require("../utils/file");

// module.exports = (pkg) => {
//   if (!pkg) {
//     console.log("Error: Enter package name");
//     return;
//   }

//   exec(`npm install ${pkg}`, (err) => {
//     if (err) {
//       console.log("Installation failed");
//       return;
//     }

//     const data = readPackage();
//     if (!data.dependencies) data.dependencies = {};

//     data.dependencies[pkg] = "latest";
//     writePackage(data);

//     console.log(pkg + " installed successfully");
//   });
// };
const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = (pkg) => {
  if (!pkg) return console.log(chalk.red("Enter package name"));

  console.log(chalk.blue("Installing " + pkg + "..."));

  exec(`npm install ${pkg}`, () => {
    console.log(chalk.green(pkg + " installed successfully"));
  });
};