const express  = require("express");
const authmiddleware = require("../Middleware/authmiddleware");
const allowroles = require("../Middleware/rolemiddleware");
const userModel  = require("../models/userModel");

const router = express.Router();

router.get("/users",authmiddleware,
    allowroles(["admin"]), async(req,res) => {
        const users = await userModel.getallusers();

        if(users.length === 0) {
          return res.status(404).json({
                message : "users not found",
                users:[]
            });
        }
       return res.status(200).json({
        count:users.length,
        users
       });
    }
)

module.exports = router;