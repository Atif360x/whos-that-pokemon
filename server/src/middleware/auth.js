const jwt = require("jsonwebtoken");
const config = require("../config/config");

function authenticate(req, res, next) {
  const authorization = req.headers.authorization || "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const payload = jwt.verify(token, config.JWT_SECRET);
    if (typeof payload === "string" || !payload.id) {
      return res.status(401).json({ message: "Invalid authentication token" });
    }

    req.user = { id: payload.id };
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticate;
