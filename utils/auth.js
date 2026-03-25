const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const usersFile = path.join(__dirname, "../users.json");

function readUsers() {
  if (!fs.existsSync(usersFile)) return [];
  return JSON.parse(fs.readFileSync(usersFile));
}

function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Register a new user
function register(username, password) {
  const users = readUsers();
  if (users.find(u => u.username === username)) {
    return { success: false, message: "Username already exists" };
  }
  const hash = bcrypt.hashSync(password, 10);
  users.push({ username, password: hash });
  writeUsers(users);
  return { success: true };
}

// Login an existing user
function login(username, password) {
  const users = readUsers();
  const user = users.find(u => u.username === username);
  if (!user) return { success: false, message: "User not found" };
  if (!bcrypt.compareSync(password, user.password)) {
    return { success: false, message: "Incorrect password" };
  }
  return { success: true };
}

module.exports = { register, login };