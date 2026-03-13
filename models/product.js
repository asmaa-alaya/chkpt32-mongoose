const mongoose = require("mongoose");

const schema=mongoose.Schema;
//Define the schema 
const productSchema = new schema({
    nameProduct:String,
    img:String,
    price:Number
 
});


//Create the model
const Product = mongoose.model('User', productchema);


module.exports=Product