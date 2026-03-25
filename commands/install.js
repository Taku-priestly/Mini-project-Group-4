const chalk = require("chalk");
const { exec } = require("child_process");

module.exports = (pkg) => {
  if (!pkg) return console.log(chalk.red("❌ Enter package name"));

  console.log(chalk.blue(`Installing ${pkg}...`));

  const child = exec(`npm install ${pkg}`, (error, stdout, stderr) => {
    if (error) {
      console.log(chalk.red(`❌ Installation failed: ${error.message}`));
      return;
    }
    if (stderr) {
      console.log(chalk.yellow(stderr));
    }
    console.log(chalk.green(`✅ ${pkg} installed successfully!`));
  });

  // Show real-time output in console
  child.stdout.pipe(process.stdout);
  child.stderr.pipe(process.stderr);
};