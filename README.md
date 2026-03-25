# Mini-project-Group-4
MEMBERS NAME
- TAKU PRIESTLY
-DJIME FOMETIO GLORIA FAITH
-MAYENGO JESSICA
-FOKOUO VALDES
-PIEUMEU ANDY 
- MOUNKAM KEVIN



build a command line interface-based app that initializes a project, install dependencies, list installed packages, update dependencies, remove dependencies and display dependency tree.

# Dependency Management System (DMS CLI)

## Table of Contents
- [Introduction](#introduction)
- [Objectives](#objectives)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Commands](#commands)
- [Advanced Features](#advanced-features)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Conclusion](#conclusion)

---

## Introduction
This project implements a **Command-Line Interface (CLI) Dependency Management System** using Node.js and npm. It simulates basic functionalities of a package manager such as installing, updating, removing, and auditing dependencies.

The system helps students understand how dependency management works, how to work with `package.json`, and how to create automated CLI tools.

---

## Objectives
By completing this project, you will be able to:
1. Create and manage a Node.js project.
2. Use `package.json` effectively.
3. Install and manage dependencies.
4. Implement automation scripts via CLI.
5. Analyze dependency trees.
6. Handle updates and security checks.
7. Apply best practices in dependency management.

---

## Features
- Initialize a project (`init`)
- Install dependencies (`install`)
- List installed packages (`list`)
- Remove packages (`remove`)
- Update dependencies (`update`)
- Security audit (`audit`)
- Display full dependency tree (`tree`)
- Interactive CLI menu
- Colored output for better readability

---

## Installation

1. Clone this repository:
```bash
git clone https://github.com/Taku-priestly/Mini-project-Group-4

cd Mini-project-Group-4

## How to test
node index.js init              # Initialize project
node index.js  install express    # Install a package
node index.js list               # List installed packages
node index.js  remove express     # Remove a package
node index.js  update             # Update all dependencies
node index.js  audit              # Run security audit
node index.js  tree               # Display dependency tree

