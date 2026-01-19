const {Router} = require("express");
const adminRouter = Router();
const {adminModel, courseModel}= require("../db");
const jwt = require("jsonwebtoken");
const {admin_secret} = require("../config");
const { adminMiddleware } = require("../middlleware/adminm");


adminRouter.post("/signup",async function(req,res){
    const {email,password,firstName,lastName}=req.body;
        
        await adminModel.create({
            email:email,
            password:password,
            
        })
        res.json({
        message:"signup suceeded"
    })
    

})

adminRouter.post("/signin",async function(req,res){
    const{email,password} = req.body;
    
        const admin = await adminModel.findOne({
            email:email,
            password:password
        })
        if(admin){
            const token = jwt.sign({
                _id:admin._id
            },admin_secret)
            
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

adminRouter.post("/courses",adminMiddleware,async function(req,res){
    const adminId = req.userId;
    const {description,imageUrl,price,title} = req.body;

    try {
        console.log('Creating course with adminId:', adminId, 'data:', {title, description, price, imageUrl});
        const course = await courseModel.create({
            description:description,
            imageUrl:imageUrl,
            price:price,
            title:title,
            creatorId:adminId
        })

        res.json({
            message:"Course Created",
            courseId:course._id
        })
    } catch(err) {
        console.error('Error creating course:', err);
        res.status(500).json({
            message:"Failed to create course",
            error:err.message
        })
    }
    
})


adminRouter.put("/courses",adminMiddleware,async function(req,res){
    const adminId = req.userId;
    const {description,imageUrl,price,title,courseId} = req.body;

    const course = await courseModel.updateOne({
        _id:courseId,
        creatorId:adminId
    },{
        description:description,
        imageUrl:imageUrl,
        price:price,
        title:title
    })

    res.json({
        message:"Course Updated",
        courseId:course._id
    })
    
})

adminRouter.get("/courses/bulk",async function(req,res){
    const adminId = req.userId

    const courses = await courseModel.find({
        creatorId:adminId
    })
    res.json({
        message:"Course returned",
        courses
    })
    
})



module.exports={
   adminRouter:adminRouter
}