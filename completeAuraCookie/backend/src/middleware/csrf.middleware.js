/**
 * Lightweight CSRF mitigation for cookie-authenticated SPAs.
 * SameSite=lax already blocks most cross-site POSTs. For cross-origin SPA
 * requests, the browser Origin header must match the configured client URL.
 */
function csrfProtection(req, res, next) {
  const method = req.method.toUpperCase();

  if (["GET", "HEAD", "OPTIONS"].includes(method)) {
    return next();
  }

  // Public auth entrypoints — SameSite=lax still mitigates classic cross-site POSTs
  const openPaths = ["/auth/register", "/auth/login"];
  if (openPaths.includes(req.path)) {
    return next();
  }

  const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
  const requestOrigin = req.headers.origin;
  const requestedWith = req.headers["x-requested-with"];

  if (requestOrigin && requestOrigin !== clientUrl) {
    return res.status(403).json({
      message: "CSRF validation failed",
    });
  }

  if (!requestOrigin && requestedWith !== "XMLHttpRequest") {
    return res.status(403).json({
      message: "CSRF validation failed",
    });
  }

  next();
}

module.exports = {
  csrfProtection,
};
