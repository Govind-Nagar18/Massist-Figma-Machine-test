import { Router } from "express";
import { Signup, Login, Profile } from "../Controller/Admincontroller.js";
import upload from "../Middleware/multer.js";
import { AdminMiddleware } from "../Middleware/Adminmiddleware.js";

const adminrouter = Router();

adminrouter.post('/signup', upload.single('user_photo'), Signup)
adminrouter.post('/login', Login)
adminrouter.post('/profile',AdminMiddleware, Profile)

export default adminrouter;