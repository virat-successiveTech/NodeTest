import { StudentController } from "../controllers/StudentController";
import { Router } from "express";
import { authenticateJwt } from "../middleware/studentMiddleware";

export const router =  Router();

const studentController  = new StudentController();

router.post('/students/login',(req,res)=>studentController.login(req,res));
router.post('/students',(req,res)=>studentController.createUser(req,res) );
router.get('/students',authenticateJwt,(req,res)=>studentController.getAllUsers(req,res));
router.put('/students/:id',authenticateJwt,(req,res)=>studentController.updateStudents(req,res));
router.delete('/students/:id',authenticateJwt,(req,res)=>studentController.deleteStudent(req,res));
router.get('/students/:id',authenticateJwt,(req,res)=>studentController.getStudentById(req,res));
router.get('/students/min',authenticateJwt,(req,res)=>studentController.getMinAge(req,res));
