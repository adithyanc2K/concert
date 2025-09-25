const jwt = require("jsonwebtoken");

const isAdmin = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "No Token Provided, Authorization declined",
      });
    }

    const decode = jwt.verify(token, process.env.SCRT_KEY);
    console.log("Decoded Token:", decode); // 👈 check if role is present

    if (decode.role && decode.role.toLowerCase() === "admin") {
      req.user = decode;
       return next(); // ✅ stop here if admin
    }

    return res.status(403).json({ message: "Admins Only!" });
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = isAdmin;
