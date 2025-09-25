const jwt = require("jsonwebtoken");

const isUser = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res
        .status(401)
        .json({ message: "No token provided. Authorization declined." });
    }

 
    const decoded = jwt.verify(token, process.env.SCRT_KEY);

  
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Auth Error:", error.message);
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = isUser;
