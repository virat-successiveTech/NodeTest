import { Request,Response,NextFunction } from "express"
import { student } from "../models/myUserModel";
import jwt from 'jsonwebtoken'
export class StudentController 
{
    //get all users 
    async getAllUsers(req: Request, res: Response) {
        try {
            const users = await student.find();
            return res.status(200).json(users);
        } catch (error) {
            return res.status(500).json({ message: "Error fetching users", error });
        }
    }

    //register or post user 
    async createUser(req: Request, res: Response) {
        const { name, email ,age , grade ,createdAt} = req.body;
        if (!name || !email) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        try {
            const existingUser = await student.findOne({ name });
            if (existingUser) {
                return res.status(409).json({ message: "User already exists" });
            }
            const newUser = await student.create({ name, email , age , grade , createdAt });
            return res.status(201).json({ message: "User created", user: newUser });
        } catch (error) {
            return res.status(500).json({ message: "Error creating user", error });
        }
    }

    //get user by id 
    async getStudentById(req :Request , res:Response )
    {
         const id = await student.findById(req.params.id);
        try { 
            const getUserById = await student.findById({id});
            return res.status(200).json({messgae:"User Fetched", user : getUserById});

        }
        catch(error)
        {
            return res.status(404).json({message :"ERror Fetching the user"})
        }
    }

    //udate student by id 
    async updateStudents (req:Request , res:Response)
    {
         const id = await student.findById(req.params.id);
        try{
const uddateStudent = await student.findByIdAndUpdate({id});
return res.status(200).json({message:"User Updated Successfuly!!" , user:uddateStudent});
        }
        catch(error)
        {
return res.status(404).json({message:"Update can't be done"});
        }
    }


    //delete student by id 
        async deleteStudent (req:Request , res:Response){
        const id = await student.findById(req.params.id);
        try{
const deletedUser = await student.findByIdAndDelete({id});
return res.status(200).json({message : "User deleted" , user : deletedUser})
        }
        catch(error)
        {

        }
    }


    //get STudent with minnimum age 

    async getMinAge (req:Request , res:Response)
    {
        const age = await student.findById(req.params.age);
        const minAge = await student.find({age});
        let min = minAge[0] ;
        for(let i =1 ; i< minAge.length;i++)
        {
if(minAge[i]<min)
{
    min = minAge[i];
}
        }
        return res.status(200).json({minnimumAge : min});
    }

        // Login (Authentication)
    async login(req: Request, res: Response) {
        const { name , email} = req.body;

        if (!name || email) {
            return res.status(400).json({ message: "Username and email are required" });
        }
           try {
            const user = await student.findOne({name});
            if (!user || !email) {
                return res.status(401).json({ message: "Invalid credentials" });
            }
             const token = jwt.sign(
                { id: user._id, name: user.name },
                "secret_key", 
                { expiresIn: "1h" }
            );

            return res.status(200).json({ message: "Login successful", token });
        } catch (error) {
            return res.status(500).json({ message: "Error during login", error });
        }
    }

}