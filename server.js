require("dotenv").config();
const app  = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

app.get("/",(req,res) => {
    res.send("Api is working");
});

const start = async() => {
try {
    const connection = await pool.getConnection();
    await connection.ping();
          connection.release();
         console.log("MYSQL CONNECTED");

    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });

    
} catch (error) {
    console.error("DB CONNECTION FAILED",error);
    process.exit(1);
}
};

start();



    

