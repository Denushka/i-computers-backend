import mongoose from "mongoose";
//user kenek kohomada save wenne eyata 
// karanna puluwan wada
const userschema = new mongoose.Schema(
    {
        email : {
            type : String,// email type eka string
            required : true,// email eka niwa awshyai
            unique : true// ekama email eken dennekta inna be   
        },
        firstName :{
            type : String,
            required : true//first name eka awashyayi
        },
        lastName :{
            type : String,
            required : true//sec name ekath awashyayi
        },
        password :{
            type : String,
            required :true//password eka awashyamai
        },
        isAdmin : {
            type : Boolean,
            required :true,//aniwaryen thiyenna oni
            default :false//true kiyala dammama wenne admin 
            // kenk widihata save wenawa ehema nethiwa 
            // customer kenek lesa save karanna oni
        },
        isBlocked :{
            type : Boolean,
            required : true,
            default : false//account eka hadanakotama 
            // block wela nethi nisa 
        },
        isEmailVerified :{
            type : Boolean,
            required :true,
            default :false//account eka hadanakotama 
            // verified wenne ne
        },
        image :{
            type : String,
            default :"/images/default-profile.png"
        }
    }
)
const User = mongoose.model("User",userschema)

export default User