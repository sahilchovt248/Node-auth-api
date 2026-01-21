const express = require("express");
const authroutes = require("./routes/authroutes");
const userroutes = require("./routes/userroutes");
const adminroutes = require("./routes/adminroutes");
const errorhandler = require("./Middleware/errorhandler");
const AppError = require("./utils/AppError");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "*",
    allowedHeaders: ["Content-Type","Authorization"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));    

app.use(express.json());

//routes
app.use("/api/auth", authroutes);
app.use("/api/user" , userroutes);
app.use("/api/admin", adminroutes);

app.use((req, res, next) => {
    const err = new AppError(`route not found - ${req.originalUrl}`);
    err.statuscode = 404;
    next(err);
});

app.use(errorhandler);

module.exports = app;