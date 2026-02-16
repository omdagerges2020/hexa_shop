const asynsWrapper = require("../../utils/async_wrapper");
const User = require("../../models/users_schema");
const validationpassword = require("../../utils/validationpassword");
const bcrypt = require('bcrypt');


const sign_up = asynsWrapper(async (req, res) => {
  const { name, email, password } = req.body;

  //   validation password
  const checkPass = validationpassword(password);
  if(!checkPass){
    return res.status(400).json({
        status_code: 400,
        message: "password must be at least 6 chracters"
    })
  }

//   check user
  const checkUser = await User.findOne({ email });
  if (checkUser) {
    return res.status(400).json({
      status_code: 400,
      message: "this email already signup before",
    });
  }

//   hash password
const hashPass = await bcrypt.hash(password, 10)

// create new user
const newuser = await User.create({
    name,
    email,
    password: hashPass
})

await newuser.save();

// response
res.status(201).json({
    status_code: 201,
    message: "user added successfuly",
    data: null
})

});

module.exports = sign_up;
