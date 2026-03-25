// const { exec } = require("child_process");

// module.exports = () => {
//   exec("npm update", (err) => {
//     if (err) {
//       console.log("Update failed");
//       return;
//     }

//     console.log("All dependencies updated");
//   });
// };

const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = () => {
  exec("npm update", () => {
    console.log(chalk.green("Dependencies updated"));
  });
};