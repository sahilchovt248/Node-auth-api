const express = require("express");
const {body} = require("express-validator");
const authcontroller = require("../Controllers/authcontroller");

const router = express.Router();

//register
router.post("/register",
    [
        body("name").isLength({min:2}).withMessage("name must be atleast 2 character"),
        body("email").isEmail().withMessage("valid email is required"),
        body("password").isLength({min:6}).withMessage("password must be min 6 char"),
        body("role").optional().isIn(["user","admin"]).withMessage("invalid role")
    ],authcontroller.register
);
//login
router.post("/login",
    [
       body("email").isEmail().withMessage("valid email required"),
        body("password").isEmpty().withMessage("password cannot be empty")
    ],
    authcontroller.login
);


module.exports = router;