import AdminModel from "../Model/Adminmodel.js";
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();

export const AdminMiddleware = async(req, res, next) => {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader)
        {
            return res.json("Please Make an Account First..")
        }

        const part = authHeader.split(' ')
        if(part.length !== 2 || part[0] !== 'Bearer')
        {
            return res.json('Unauthorized...')
        }

        const token = part[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const admin = await AdminModel.findById(decoded.id)

        req.admin = admin;
        next();
    }
    catch(err)
    {
        console.error(err);
        return res.json('Internal Error')
    }
}