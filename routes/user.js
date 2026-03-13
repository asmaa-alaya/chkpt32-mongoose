const express=require("express");

const userRouter=express.Router();


//addd user 
userRouter.post("/add",async (req,res)=>{
    try {
        let newUser=new User(req.body);
        let result = await newUser.save();
        res.send({user:result,msg:"user is added"})
    } catch (error) {
        console.log(error)
        
    }
})

// //get all users 
// userRouter.get("/",async (req,res)=>{
//     try {
//         let newUser=new UserActivation(req.body);
//         let result = await newUser.find();
//         res.send({users:result,msg:"all users"})
//     } catch (error) {
//         console.log(error)
        
//     }
// })

// // find user by id 
// userRouter.get("/:id",async (req,res)=>{
//     try {
//         let newUser=new UserActivation(req.body);
//         let result = await newUser.findById(req.params.id);
//         res.send({user:result,msg:"one user"})
//     } catch (error) {
//         console.log(error)
        
//     }
// })



// delete user 
// userRouter.delete("/:id",async (req,res)=>{
//     try {
//         let newUser=new UserActivation(req.body);
//         let result = await newUser.findByIdAndDelete(req.params.id);
//         res.send({msg:"user deleted"})
//     } catch (error) {
//         console.log(error)
        
//     }
// })


//edit user

// userRouter.push("/:id",async (req,res)=>{
//     try {
//         let newUser=new UserActivation(req.body);
//         let result = await User.findByIdAndUpdate(
//             {_id:req.params.id},{$set:{...req.body}});
//         res.send({msg:"user updated"})
//     } catch (error) {
//         console.log(error)
        
//     }
// })



module.exports=userRouter