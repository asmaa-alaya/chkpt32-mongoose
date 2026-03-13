// const mongoose=require("mongoose");

// const connectDB = async()=>{
   
// try {
//     let result=await mongoose.connect(
// "mongodb+srv://asmaa:asma123@cluster0.pq1gnlx.mongodb.net/chkpt32");
//     console.log("database is connected"
// );
// } catch (error) {
//     console.log(error);
//     console.log("console is not connected");
// }
// }



// module.exports=connectDB 

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("database is connected");
  } catch (error) {
    console.log(error);
    console.log("database is not connected");
  }
};

module.exports = connectDB;