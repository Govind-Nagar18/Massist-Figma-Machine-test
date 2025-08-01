import mongoose from "mongoose";

const AdminSchema = mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String,
    photo:String
})

const AdminModel = mongoose.model("Admin", AdminSchema)

export default AdminModel;