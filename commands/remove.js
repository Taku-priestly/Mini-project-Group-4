// const { exec } = require("child_process");
// const { readPackage, writePackage } = require("../utils/file");

// module.exports = (pkg) => {
//   if (!pkg) {
//     console.log("Error: Enter package name");
//     return;
//   }

//   exec(`npm uninstall ${pkg}`, (err) => {
//     if (err) {
//       console.log("Removal failed");
//       return;
//     }

//     const data = readPackage();
//     delete data.dependencies[pkg];
//     writePackage(data);

//     console.log(pkg + " removed successfully");
//   });
// };

const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = (pkg) => {
  if (!pkg) return console.log(chalk.red("Enter package name"));

  exec(`npm uninstall ${pkg}`, () => {
    console.log(chalk.green(pkg + " removed"));
  });
};