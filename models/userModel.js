const pool = require("../config/db");

const finduserbyEmail = async(email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?",[email]);
  return rows[0];
};

const finduserbyID = async(id) => {
    const [rows] = await pool.query("SELECT name, email, role, created_at FROM users WHERE id = ?",[id]);
    return rows[0];
};

const createuser = async({name,email,password,role = "user"}) => {
const [result] = await pool.query("INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
    [name,email,password,role]);
    const id = result.insertId;
   return finduserbyID(id);
}

const getallusers = async() => {
   const[rows] = await pool.query("SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC");
   return rows;
};

module.exports = {
    finduserbyEmail,
    finduserbyID,
    createuser,
    getallusers
};