const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const AppError = require("../utils/AppError");

const authmiddleware = (req,res,next) => {
    
      const authheader =  req.headers.authorization;
      if(!authheader) {
        throw new AppError("no authorization header",401);
      }

      const parts = authheader.split(" ");
      if(parts.length !== 2 || parts[0] !== "Bearer") {
       throw new AppError("invalid authorization format",401);
      }

      const token = parts[1];
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
     req.user = decoded;
     next();
    };
        
module.exports  = authmiddleware;