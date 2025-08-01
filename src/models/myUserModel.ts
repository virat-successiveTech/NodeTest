import { number, string } from "joi";
import mongoose from "mongoose";

const Student = new mongoose.Schema({
    name : {type:String , required:true},
    age : {type:Number },
    grade : {type: String },
    email : {type:String , required : true},
    createdAt : {type:Date}

})

export const student = mongoose.model('myStudents',Student);
