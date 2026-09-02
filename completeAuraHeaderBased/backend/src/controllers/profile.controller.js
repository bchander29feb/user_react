const {
  findUserById,
  findUserByEmail,
  sanitizeUser,
  saveUsers,
  reloadUsers,
} = require("../data/users");
const { validateName, validateEmail, normalizeEmail } = require("../utils/validation");

function applyProfileUpdates(user, { name, email }) {
  if (name !== undefined) {
    const nameError = validateName(name);
    if (nameError) return { error: nameError };
    user.name = name.trim();
  }

  if (email !== undefined) {
    const emailError = validateEmail(email);
    if (emailError) return { error: emailError };

    const normalizedEmail = normalizeEmail(email);
    const existingUser = findUserByEmail(normalizedEmail);

    if (existingUser && existingUser.id !== user.id) {
      return { error: "Email already registered", status: 409 };
    }

    user.email = normalizedEmail;
  }

  if (name === undefined && email === undefined) {
    return { error: "Provide name and/or email to update" };
  }

  return { user };
}

function getProfile(req, res, next) {
  try {
    reloadUsers();

    const user = findUserById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
}

function updateProfile(req, res, next) {
  try {
    reloadUsers();

    const user = findUserById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const result = applyProfileUpdates(user, req.body || {});

    if (result.error) {
      return res.status(result.status || 400).json({ message: result.error });
    }

    saveUsers();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfile,
  updateProfile,
};
