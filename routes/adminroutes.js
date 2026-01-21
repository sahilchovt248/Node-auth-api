const express  = require("express");
const authmiddleware = require("../Middleware/authmiddleware");
const allowroles = require("../Middleware/rolemiddleware");
const userModel  = require("../models/userModel");
const admincontroller = require("../Controllers/admincontroller");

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

 router.patch("/users/:id/role",authmiddleware,
    allowroles(["admin"]), admincontroller.updaterole);

    router.patch("/users/:id/block", authmiddleware,
         allowroles(["admin"]), admincontroller.blockuser
    );

    router.delete("/users/:id/delete",authmiddleware,
        allowroles(["admin"]), admincontroller.deleteuser
    );

module.exports = router;