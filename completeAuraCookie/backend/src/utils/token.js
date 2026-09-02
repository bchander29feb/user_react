const jwt = require("jsonwebtoken");
const crypto = require("crypto");

function generateAccessToken(payload) {
  return jwt.sign(
    {
      ...payload,
      jti: crypto.randomUUID(),
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "15m",
      algorithm: "HS256",
    }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["HS256"],
  });
}

/** Parse JWT_EXPIRES_IN like 15m / 1h into milliseconds for cookie maxAge */
function getJwtExpiresInMs() {
  const value = process.env.JWT_EXPIRES_IN || "15m";
  const match = String(value).match(/^(\d+)([smhd])$/i);

  if (!match) {
    return 15 * 60 * 1000;
  }

  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };

  return amount * multipliers[unit];
}

module.exports = {
  generateAccessToken,
  verifyAccessToken,
  getJwtExpiresInMs,
};
