const inquirer = require("inquirer");

const commands = {
  init: require("./commands/init"),
  install: require("./commands/install"),
  list: require("./commands/list"),
  remove: require("./commands/remove"),
  update: require("./commands/update"),
  audit: require("./commands/audit"),
};

const args = process.argv.slice(2);
// const cmd = args[0];
// const param = args[1];
if (args.length === 0) {
 inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "Select command:",
      choices: ["init", "install", "list", "remove", "update", "audit", "tree"]
    },
    {
      type: "input",
      name: "pkg",
      message: "Enter package (if needed):",
      when: (answers) => ["install", "remove"].includes(answers.action)
    }
  ]).then((answers) => {
    commands[answers.action](answers.pkg);
  });
} else {
  const cmd = args[0];
  const param = args[1];
if (commands[cmd]) {
  commands[cmd](param);
} else {
  console.log("Unknown command");
}
}