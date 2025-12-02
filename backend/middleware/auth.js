const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const header = req.headers["authorization"];      // "Bearer token"
  if (!header) return res.status(401).json({ msg: "No token, auth denied" });

  const token = header.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Invalid token format" });

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret123"
    );
    req.user = decoded;     // { userId, role }
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token not valid" });
  }
};

module.exports = auth;
