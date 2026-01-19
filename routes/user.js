const { Router } = require("express");
const userRouter = Router();
const jwt = require("jsonwebtoken");
const {user_secret} = require("../config");
const {purchaseModel, userModel} = require("../db");
const {userMiddleware} = require("../middlleware/userm")

    userRouter.post("/signup",async function(req,res){
        const {email,password,firstName,lastName}=req.body;
        
        await userModel.create({
            email:email,
            password:password,
            firstName:firstName,
            lastName:lastName
        })
        res.json({
        message:"signup suceeded"
    })
    
 
})


userRouter.post("/signin",async function(req,res){
    const{email,password} = req.body;

    const user =await userModel.findOne({
        email:email,
        password:password
    })
    if(user){
        const token = jwt.sign({
            _id:user._id
        },user_secret)
        
        res.json({
            token:token
        })
        
    }
    else{
            res.status(404).json({
                message:"incorrect creds"
            })
        }
        

})


userRouter.get("/purchases",userMiddleware,async function(req,res){
    const userId = req.userId
    
    const purchases = await purchaseModel.find({
        userId:userId
       
    })
    res.json({
        purchases:purchases
    })
    })






module.exports={
    userRouter:userRouter
}