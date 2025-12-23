 const AppError = require("../utils/AppError");
const asynchandle = require("../utils/Asynchandle");
 
 const allowroles = (roles) => {
return (req,res,next) => {
    
         if (!req.user || !req.user.role) {
       throw new AppError("role not found",401);
    }

    if(!roles.includes(req.user.role)) {
       throw new AppError("insufficient role",403);
    }

    next();
    } 
 };

 module.exports = allowroles;