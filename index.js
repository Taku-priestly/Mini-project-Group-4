// import inquirer from "inquirer";

// const commands = {
//   init: require("./commands/init"),
//   install: require("./commands/install"),
//   list: require("./commands/list"),
//   remove: require("./commands/remove"),
//   update: require("./commands/update"),
//   audit: require("./commands/audit"),
// };

// const args = process.argv.slice(2);
// // const cmd = args[0];
// // const param = args[1];
// if (args.length === 0) {
//  inquirer.prompt([
//     {
//       type: "list",
//       name: "action",
//       message: "Select command:",
//       choices: ["init", "install", "list", "remove", "update", "audit", "tree"]
//     },
//     {
//       type: "input",
//       name: "pkg",
//       message: "Enter package (if needed):",
//       when: (answers) => ["install", "remove"].includes(answers.action)
//     }
//   ]).then((answers) => {
//     commands[answers.action](answers.pkg);
//   });
// } else {
//   const cmd = args[0];
//   const param = args[1];
// if (commands[cmd]) {
//   commands[cmd](param);
// } else {
//   console.log("Unknown command");
// }
// }



// const inquirer = require("inquirer"); 
// const init = require("./commands/init");
// const install = require("./commands/install");
// const list = require("./commands/list");
// const remove = require("./commands/remove");
// const update = require("./commands/update");
// const audit = require("./commands/audit");
// const tree = require("./commands/tree");

// const commands = { init, install, list, remove, update, audit, tree };

// const args = process.argv.slice(2);

// if (args.length === 0) {
//   // INTERACTIVE MENU
//   inquirer
//     .prompt([
//       {
//         type: "list",
//         name: "action",
//         message: "Select command:",
//         choices: ["init", "install", "list", "remove", "update", "audit", "tree"],
//       },
//       {
//         type: "input",
//         name: "pkg",
//         message: "Enter package name (if needed):",
//         when: (answers) => ["install", "remove"].includes(answers.action),
//       },
//     ])
//     .then((answers) => {
//       commands[answers.action](answers.pkg);
//     });
// } else {
//   const cmd = args[0];
//   const param = args[1];
//   if (commands[cmd]) {
//     commands[cmd](param);
//   } else {
//     console.log("Unknown command");
//   }
// }
// const { register, login } = require("./utils/auth");

// async function authenticate() {
//   const answers = await inquirer.prompt([
//     {
//       type: "list",
//       name: "action",
//       message: "Do you want to login or register?",
//       choices: ["Login", "Register"]
//     },
//     {
//       type: "input",
//       name: "username",
//       message: "Enter username:"
//     },
//     {
//       type: "password",
//       name: "password",
//       message: "Enter password:"
//     }
//   ]);

//   if (answers.action === "Register") {
//     const res = register(answers.username, answers.password);
//     if (res.success) console.log("✅ Registration successful!");
//     else {
//       console.log("❌ " + res.message);
//       return authenticate(); // retry
//     }
//   }

//   if (answers.action === "Login") {
//     const res = login(answers.username, answers.password);
//     if (res.success) {
//       console.log("✅ Login successful!");
//     } else {
//       console.log("❌ " + res.message);
//       return authenticate(); // retry
//     }
//   }
// }

// // Call authentication before showing CLI menu
// await authenticate();

const inquirer = require("inquirer"); 
const chalk = require("chalk");

const init = require("./commands/init");
const install = require("./commands/install");
const list = require("./commands/list");
const remove = require("./commands/remove");
const update = require("./commands/update");
const audit = require("./commands/audit");
const tree = require("./commands/tree");

const { register, login } = require("./utils/auth");

const commands = { init, install, list, remove, update, audit, tree };

// Wrap everything in an async main function
async function main() {
  // --- Step 1: Authenticate user ---
  await authenticate();

  // --- Step 2: Command-line arguments ---
  const args = process.argv.slice(2);

  if (args.length === 0) {
    // INTERACTIVE MENU
    const answers = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "Select command:",
        choices: ["init", "install", "list", "remove", "update", "audit", "tree"],
      },
      {
        type: "input",
        name: "pkg",
        message: "Enter package name (if needed):",
        when: (answers) => ["install", "remove"].includes(answers.action),
      },
    ]);

    commands[answers.action](answers.pkg);
  } else {
    const cmd = args[0];
    const param = args[1];
    if (commands[cmd]) {
      commands[cmd](param);
    } else {
      console.log(chalk.red("Unknown command"));
    }
  }
}

// --- Authentication function ---
async function authenticate() {
  const answers = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "Do you want to login or register?",
      choices: ["Login", "Register"]
    },
    {
      type: "input",
      name: "username",
      message: "Enter username:"
    },
    {
      type: "password",
      name: "password",
      message: "Enter password:"
    }
  ]);

  if (answers.action === "Register") {
    const res = register(answers.username, answers.password);
    if (res.success) {
      console.log(chalk.green("✅ Registration successful!"));
    } else {
      console.log(chalk.red("❌ " + res.message));
      return authenticate(); // retry
    }
  }

  if (answers.action === "Login") {
    const res = login(answers.username, answers.password);
    if (res.success) {
      console.log(chalk.green("✅ Login successful!"));
    } else {
      console.log(chalk.red("❌ " + res.message));
      return authenticate(); // retry
    }
  }
}

// --- Start program ---
main();