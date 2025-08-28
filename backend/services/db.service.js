const mongo=require('mongoose');
const url="mongodb+srv://dorem45454545:TwcFYY9Ye6x5LjNZ@cluster0.3gu2c.mongodb.net/crud";

mongo.connect(url);

const readRecord=async (schema)=>{
   const dbRes=await schema.find();
   return dbRes;
}

const createRecord=async (data,schema)=>{
    const dbRes=await new schema(data).save();
    return dbRes;
 }
 const updateRecord=async (id,data,schema)=>{
    const dbRes=await schema.findByIdAndUpdate(id,data,{new:true});
    return dbRes;
 }

const removeRecord=async (id,schema)=>{
    const dbRes=await schema.findByIdAndDelete(id);
    return dbRes;
 }

module.exports={
readRecord,
createRecord,
updateRecord,
removeRecord
}