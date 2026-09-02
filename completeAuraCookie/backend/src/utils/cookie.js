/**
 * Cookie helpers for HttpOnly JWT auth.
 *
 * HttpOnly prevents JavaScript from reading the cookie via document.cookie.
 * It does NOT fully prevent XSS — a malicious script can still trigger
 * authenticated requests as the logged-in user while the cookie is present.
 */

const { getJwtExpiresInMs } = require("./token");

function getCookieName() {
  return process.env.COOKIE_NAME || "accessToken";
}

function getCookieOptions() {
  const sameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
  const secure = String(process.env.COOKIE_SECURE).toLowerCase() === "true";

  return {
    httpOnly: true,
    secure,
    sameSite,
    maxAge: getJwtExpiresInMs(),
    path: "/api",
  };
}

function getClearCookieOptions() {
  const { maxAge, ...options } = getCookieOptions();
  return options;
}

module.exports = {
  getCookieName,
  getCookieOptions,
  getClearCookieOptions,
};
