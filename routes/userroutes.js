const express = require("express");
const authmiddleware = require("../Middleware/authmiddleware");
const authcontroller = require("../Controllers/authcontroller");

const router = express.Router();

router.get("/profile",authmiddleware,
    authcontroller.profile
);


module.exports = router;