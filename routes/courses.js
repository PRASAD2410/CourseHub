const {Router} = require("express");
const courseRouter = Router();
const {userMiddleware} = require("../middlleware/userm");
const {purchaseModel, courseModel} = require("../db");

    courseRouter.post("/user/purchases",userMiddleware,async function(req,res){
    const userId = req.userId
    const courseId = req.body.courseId
    try {
        await purchaseModel.create({
            userId:userId,
            courseId:courseId
        })
        res.json({
            message:"course purchased"
        })
    } catch(err) {
        res.status(500).json({
            message:"Failed to purchase course",
            error:err.message
        })
    }
})

courseRouter.get("/preview",async function(req,res){
    try {
        console.log('Preview route called');
        const courses = await courseModel.find({})
        console.log('Courses found:', courses.length, courses);
        res.json({
            courses:courses,
            count: courses.length
        })
    } catch(err) {
        console.error('Error in preview route:', err);
        res.status(500).json({
            message:"Failed to fetch courses",
            error:err.message
        })
    }
})


module.exports={
    courseRouter:courseRouter
}
