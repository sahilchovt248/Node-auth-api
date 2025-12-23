const bcrypt = require("bcrypt");
const {validationResult} = require("express-validator");
const userModel = require("../models/userModel");
const generateToken = require("../utils/generateToken");
const asynchandle = require("../utils/Asynchandle");
const AppError = require("../utils/AppError");

const saltrounds = Number(process.env.BCRYPT_SALT_ROUND) || 10;

const register = asynchandle(async(req,res) => {

   const err = validationResult(req);
   if(!err.isEmpty()) {
    const error = new AppError("validation error");
    error.statuscode = 400;
    error.errors = err.array();
    throw error;
   }

   const {name,email,password,role} = req.body;
   const existing = await userModel.finduserbyEmail(email);
   if(existing) {
   throw new AppError("email already in use",400);
   }

   const hashed = await bcrypt.hash(password, 10);
  const user = await userModel.createuser({name, email, password: hashed, role});

  const token = generateToken({id: user.id, role:user.role});
  
 return res.status(201).json({
    message : "user registered successfully",
    user :{ id : user.id,
        name : user.name,
        email : user.email,
        role : user.role
    },
    token
  });
});

const login = asynchandle(async(req,res) => {

    const{email,password} = req.body;
   const user = await userModel.finduserbyEmail(email);
   if(!user) {
    throw new AppError("invalid credentials",401);
   }
  
  const isMatch = await bcrypt.compare(password, user.password);
  if(!isMatch) {
    throw new AppError("invalid credentials", 401);
  }

   const token = generateToken({ id : user.id,
    role : user.role
  });

return res.json({
      message : "login successful",
    user : { id : user.id,
        name : user.name,
        email : user.email,
        role : user.role
    },
    token
});
});

const profile = asynchandle(async(req,res) => {
        const user = await userModel.finduserbyID(req.user.id);
        if(!user) {
            throw new AppError("user not found",404);
        }
        return res.json({user});
});


module.exports = {
    register,
    login,
    profile
};