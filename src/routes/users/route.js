const express = require("express");
const sign_up = require("../../controllers/auth/sign_up");
const auth_check = require("../../middlewares/auth/auth_check");
const login = require("../../controllers/auth/login");
const route = express.Router();

route.post("/signup", auth_check, sign_up);
route.post("/login", auth_check, login);


module.exports = route;