const { exec } = require("child_process");

module.exports = () => {
  exec("npm list --depth=0", (err, stdout) => {
    console.log(stdout);
  });
};