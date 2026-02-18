import express from "express";//framework eka ekiyanne dipendances eka
import mongoose from "mongoose";//database eka
import studentRouter from "./routers/studentrouter.js";//connect to the router
import userRouter from "./routers/userrouter.js";
import authenticateUser from "./middleweres/authentication.js";
import productRouter from "./routers/productrouter.js";

const app = express()
//app ekata mulin me http request hadunwadenna oni
//ehema karanna nam me widihata code karanna oni
//siyalu code walata kalin thamai karanna oni
const mongodburi ="mongodb+srv://admin:Sansala55@cluster0.bqfnbb1.mongodb.net/icomputers?appName=Cluster0"

mongoose.connect(mongodburi).then(
    ()=>{ 
        console.log("connected to mongodb")
    }
)
//data base eka connect karaganna oni
app.use(express.json())
app.use(authenticateUser)

app.use("/student",studentRouter)
app.use("/users",userRouter)
app.use("/products",productRouter)
//middle wer eka express.json
// eka parakata awashya wena funtion ekak kshanikawa hadaganna
// mekata kiyanne arrow funtion
app.listen(3000,(req,res)=>{
    console.log("sever is running on port 3000")
})
