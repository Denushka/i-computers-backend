import express from "express"
import { createStudent, deleteStudent, getStudent, putStudent } from "../controllers/studentcontroller.js"
//student kiyana kenawa import kranna oni ctrl+space
const studentRouter = express.Router()

studentRouter.get("/",getStudent)
studentRouter.post("/",createStudent)
studentRouter.put("/",putStudent)
studentRouter.delete("/",deleteStudent)


export default studentRouter
