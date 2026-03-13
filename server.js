const express=require("express");
const app=express();
require("dotenv").config();//pour lire les variables d'env 


require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);//to bypass the error of the dns 

const connectDB=require("./config/dbconnect");

app.use(express.json());//configuration json pour etre lu par postman
connectDB();



app.use("/user",require("./routes/user"))
app.listen(process.env.PORT, (err)=>err?console.log(err):console.log("server is running"))


// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();

// mongoose.connect("mongodb://asmaa:asma123@cluster0.pq1gnlx.mongodb.net/mydb")
// .then(() => console.log("MongoDB connected"))
// .catch(err => console.log(err));

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });