const fs = require("fs");
const path = require("path");

const STORE_PATH = path.join(__dirname, "users.store.json");

const users = [];
let nextId = 1;

function loadUsers() {
  users.splice(0, users.length);
  nextId = 1;

  try {
    if (!fs.existsSync(STORE_PATH)) {
      return;
    }

    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const data = JSON.parse(raw);

    if (Array.isArray(data.users)) {
      users.push(...data.users);
    }

    if (Number.isInteger(data.nextId) && data.nextId > 0) {
      nextId = data.nextId;
    }
  } catch (error) {
    console.error("Failed to load users store:", error.message);
  }
}

function reloadUsers() {
  loadUsers();
}

function saveUsers() {
  try {
    fs.writeFileSync(
      STORE_PATH,
      JSON.stringify({ users, nextId }, null, 2),
      "utf8"
    );
  } catch (error) {
    console.error("Failed to save users store:", error.message);
  }
}

function getNextId() {
  return nextId++;
}

function findUserByEmail(email) {
  return users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );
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

loadUsers();

module.exports = {
  users,
  getNextId,
  findUserByEmail,
  findUserById,
  getRoleForNewUser,
  sanitizeUser,
  saveUsers,
  reloadUsers,
};
