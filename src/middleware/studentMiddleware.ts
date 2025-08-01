import { Request,Response , NextFunction } from "express";
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
    user?:any;
}
export const authenticateJwt = (req:AuthRequest,res:Response,next:NextFunction)=>
{
    const authHeader = req.headers.authorization;
    
    if(!authHeader || !authHeader.startsWith('Bearer'))
    {
return res.status(401).json({message : 'Invalid or expired token'});
    }
    const token = authHeader.split(' ')[1];

    try{
        const decoded = jwt.verify(token,"secret_key");
        req.user=decoded;
        next();
    }
    catch (error)
    {
        return res.status(404).json({message:'You need to login first'});
    }
    finally{
        console.log("HI BRO")
    }
    
}