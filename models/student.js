import mongoose from "mongoose";

const studentschema = new mongoose.Schema(
    {
        Name : String,
        Age : Number,
        Mobile :Number,
        City : String
    }
)

const Student = mongoose.model("Student",studentschema)

export default Student