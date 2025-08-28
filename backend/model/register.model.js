const mongo= require('mongoose');
const {Schema}=mongo;
const registerSchema=new Schema({
    profile:String,
    name:String,
    gender:String,
    email:{
        type:String,
        unique:true
    },
    mobile:String,
    dob:String,
    address:String,
    createdAt:{
        type:Date,
        default:Date.now
    }
});
module.exports=mongo.model('register',registerSchema);