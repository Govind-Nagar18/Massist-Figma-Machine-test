import AdminModel from "../Model/Adminmodel.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

export const Signup = async (req, res) => {
    try
    {
        const {name, email, password} = req.body;
        const photo = req.file?.path;

        if(!email || !password || !name) 
        {
            return res.status(400).json("All fields Required...")
        }

        const existemail = await AdminModel.findOne({email})

        if(existemail)
        {
            return res.status(409).json("Email already Exist..")
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const admin = new AdminModel({
            name,
            email,
            photo,
            password:hashedpassword
        })

        await admin.save();

        const token = jwt.sign({id:admin._id}, process.env.JWT_SECRET, {
            expiresIn:'1h'
        })

        return res.status(200).json({
            Message:"Signup Successfully..",
            token, 
            admin:{
                name:admin.name,
                email:admin.email,
                photo:admin.photo
            }
        })
    }
    catch(err)
    {
        console.error(err)
        return res.status(500).json("Internal Server Error..")
    }
};

export const Login = async(req, res) => {
    try{
        const {email, password} = req.body;

         if(!email || !password) 
        {
            return res.status(400).json("All fields Required...")
        }

        const ispassword = await bcrypt.compare(password, admin.password)
        if(!ispassword)
        {
            return res.json('Invalid Password..')
        }

        const admin = await AdminModel.findOne({email})

        if(!admin)
        {
            return res.status(404).json("Admin Not Found..")
        }


        const token = jwt.sign({id:admin._id}, process.env.JWT_SECRET, {
            expiresIn:'1h'
        })

        return res.status(200).json({
            Message:"Signup Successfully..",
            token, 
            admin:{
                name:admin.name,
                email:admin.email,
                photo:admin.photo
            }
        })
    }
    catch(err)
    {
        console.error(err)
        return res.json("Internal Server Error..");
    }
}

export const Profile = async(req, res) => {
    try{
        admin = req.admin
        return res.json({
            name:admin.name,
            email:admin.email,
            photo:admin.photo
        })
    }
    catch(err)
    {
        console.error(err)
        return res.json("Create an Account..")
    }
}

