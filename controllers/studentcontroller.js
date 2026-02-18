import Student from "../models/student.js"

export function createStudent(req,res){
    if(req.user == null){
        res.status(403).json({
            message : "unauthorized access you must creating student"
        })
        return
    }
    if(req.user.isAdmin){
        res.json({
            message : "Only Admings can Create students"
        })
        return
    }
    console.log(req.body)//req eke body eka 
    const newStudent = new Student({
        Name:req.body.Name,
        Age:req.body.Age,
        Mobile:req.body.Mobile,
        City:req.body.City
    })  
        newStudent.save().then(()=>{
            res.json({
                message:"Student Created Successfully "+ req.body.Name
            })
    })
}
export async function createStudentasync(req, res){
    try{
        const newStudent = new Student({
        Name:req.body.Name,
        Age:req.body.Age,
        Mobile:req.body.Mobile,
        City:req.body.City
    })
    await newStudent.save()
    res.json({
        message:"student creat from async"
    })
    }catch(error){
        console.log("Error creating student:", error)
    }
}

export function putStudent(req,res){
    Student.find().then(()=>{
        console.log("Student Retrieved Successfully")
        res.json({
            message:"Student Created Successfully "
        })    
    })
}
export function getStudent(req,res){
    Student.find().then(
        (students)=>{
            res.json(students)
        }
    )
}
export function deleteStudent(req,res){
    console.log("delete request received....")
}