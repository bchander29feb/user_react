const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "users.store.json");
const users = loadUsers();

let nextId = users.reduce((maxId, user) => Math.max(maxId, user.id), 0) + 1;

function loadUsers() {
  try {
    const storedUsers = JSON.parse(fs.readFileSync(usersFile, "utf8"));
    return Array.isArray(storedUsers) ? storedUsers : [];
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return [];
  }
}

function saveUsers() {
  const temporaryFile = `${usersFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(users, null, 2));
  fs.renameSync(temporaryFile, usersFile);
}

function getNextId() {
  return nextId++;
}

function findUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

function findUserById(id) {
  return users.find((user) => user.id === id);
}

/**
 * First registered user becomes admin; others are regular users.
 * Admin can manage all users. Regular users manage only themselves via /me.
 */
function getRoleForNewUser() {
  return users.length === 0 ? "admin" : "user";
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

module.exports = {
  users,
  getNextId,
  saveUsers,
  findUserByEmail,
  findUserById,
  getRoleForNewUser,
  sanitizeUser,
};
