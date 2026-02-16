const asynsWrapper = require("../../utils/async_wrapper");
const User = require("../../models/users_schema");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");

const login = asynsWrapper(async (req, res) => {
  const { email, password } = req.body;

  const checkuser = await User.findOne({ email });

  if (!checkuser) {
    return res.status(400).json({
      status_code: 400,
      message: "invalid email",
    });
  }

  //  check pass
  const checkpass = await bcrypt.compare(password, checkuser.password);
  if (!checkpass) {
    return res.status(400).json({
      status_code: 400,
      message: "invalid login crendtials",
    });
  }

  // create token
  const token = jwt.sign(
    { userId: checkuser._id, userRole: checkuser.role },
    process.env.SECRET_KEY,
  );

  res.status(200).json({
    status_code: 200,
    message: "login success",
    data: token
  })
});

module.exports = login;
