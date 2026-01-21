
const userModel = require("../models/userModel");
const asynchandle = require("../utils/Asynchandle");
const AppError = require("../utils/AppError");

const updaterole = asynchandle(async(req, res) => {
    const {id} = req.params;
    const {role} =  req.body;

    if(!['user','admin'].includes(role)) {
        throw new AppError('invalid role', 400);
    }

    await userModel.updaterole(id,role);
    res.json({message: "role updated"});
});

const blockuser = asynchandle(async(req, res) => {
    const {id} = req.params;
    await userModel.blockuser(id);
    res.json({message: "user blocked successfully"});
});

const deleteuser = asynchandle(async(req, res) => {
    const {id} = req.params;
    await userModel.deleteuser(id);
    res.json({message: "user deleted successfully"});
});

module.exports = {
    updaterole,
    blockuser,
    deleteuser
};