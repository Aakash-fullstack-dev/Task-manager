 import jwt from "jsonwebtoken";

 const authMiddleware = (req, res, next) => {
    try {
        const authheader = req.headers.authorization
        
        if(!authheader || !authheader.startsWith("Bearer")){
            return res.status(401).json({
                message: "access denied no token provided"
            });
        }

        const token = authheader.split(" ")[1];

        const decoded = jwt.verify(
            token, 
            process.env.JWT_SECRET
        )

        req.userId = decoded.userId;

        next()


    } catch(error){
        return res.status(401).json({
            message: "invalid or expired token"
        })
    }
 };

 export default authMiddleware;