import multer from "multer";
import {CloudinaryStorage} from 'multer-storage-cloudinary'
import cloudinary from "../utils/cloudinary.js";

const storage = new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:'user_photo',
        allowed_formate:["jpg", "jpeg", "png"],
        transformation:[{width:500, height:500, crop:'limit'}]
    }
})

const upload = multer(storage)

export default upload;