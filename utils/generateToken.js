const jwt = require("jsonwebtoken");

const generateToken = (payload) => {
    const secret = process.env.JWT_SECRET;
   return jwt.sign(payload,secret, 
    { expiresIn: process.env.EXPIRES_IN || "1d"});
    
};

module.exports = generateToken;