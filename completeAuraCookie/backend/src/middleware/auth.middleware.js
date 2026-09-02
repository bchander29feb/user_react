const { verifyAccessToken } = require("../utils/token");
const { getCookieName } = require("../utils/cookie");
const { isDenylisted } = require("../data/tokenDenylist");
const { findUserById } = require("../data/users");

/**
 * Cookie-based JWT authentication.
 * Reads JWT from HttpOnly cookie only — does NOT use Authorization Bearer.
 */
function authenticateToken(req, res, next) {
  const cookieName = getCookieName();
  const token = req.cookies?.[cookieName];

  if (!token) {
    return res.status(401).json({
      message: "Authentication cookie required",
    });
  }

  try {
    const decoded = verifyAccessToken(token);

    if (isDenylisted(decoded.jti)) {
      return res.status(401).json({ message: "Invalid access token" });
    }

    const user = findUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "Invalid access token" });
    }

    req.user = decoded;
    req.currentUser = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Access token expired",
      });
    }

    return res.status(401).json({
      message: "Invalid access token",
    });
  }
}

module.exports = {
  authenticateToken,
};
