const jwt = require("jsonwebtoken");
const {admin_secret} = require("../config");


function adminMiddleware(req,res,next){
    const token = req.headers.token;
    try {
        const decoded = jwt.verify(token,admin_secret);
        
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
    adminMiddleware:adminMiddleware
}