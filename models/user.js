const mongoose = require("mongoose");

const schema=mongoose.Schema;
//Define the schema 
const userSchema = new schema({
    name:String,
    email:{type:String,unique:true},
    age:Number,
    isAdmin:{type:Boolean,default:false}
 
});


//Create the model
const User = mongoose.model('User', userchema);


module.exports=User