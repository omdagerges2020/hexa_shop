const express = require("express");
const get_products = require("../../controllers/products/get_products");
const authentication = require("../../middlewares/authentication");
const authorization = require("../../middlewares/authorization");
const router = express.Router();

router.get("/", authentication, get_products)

module.exports = router;

