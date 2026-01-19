const jwt = require("jsonwebtoken");
const {user_secret} = require("../config");

function userMiddleware(req,res,next){
    const token = req.headers.token;
    try {
        const decoded = jwt.verify(token,user_secret);
        
        if(decoded){
            req.userId=decoded._id;
            next()
        }
    } catch(err) {
        res.status(401).json({
            message:"you are not signed in"
        })
    }
}

module.exports={
    userMiddleware:userMiddleware
}