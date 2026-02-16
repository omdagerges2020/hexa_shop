const auth_check = async (req, res, next) => {
  const { name, email, password } = req.body;

  if (req.url === "/signup") {
    if (!name || !email || !password) {
      return res.status(404).json({
        status_code: 404,
        message: "name and email and password fields is required",
      });
    }
  } else {
    if (!email || !password) {
      return res.status(404).json({
        status_code: 404,
        message: "name and email fields is required",
      });
    }
  }

  next()
};

module.exports = auth_check;
