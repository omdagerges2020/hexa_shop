var jwt = require("jsonwebtoken");
const asynsWrapper = require("../utils/async_wrapper");

const authentication = asynsWrapper(async (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader) {
    return res.status(401).json({
      status_code: 401,
      message: "Un Authorized",
    });
  }

  const token = authHeader.split(" ")[1];
  const secretKey = process.env.SECRET_KEY;

  const checkToken = jwt.verify(token, secretKey);

  req.role = checkToken
  next();
});

module.exports = authentication;
