const asynsWrapper = require("../utils/async_wrapper");

const authorization = asynsWrapper(async (req, res, next) => {
  const userRole = req.role.userRole;
  if(userRole == "admin"){
   next()
  }else {
    res.status(401).json({
      status_code: 401,
      message: "Un Authorized"
    })
  }
});

module.exports = authorization;
