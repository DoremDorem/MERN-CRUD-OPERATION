const express=require('express');
const controller=require('../controller/controller');
const registerSchema=require('../model/register.model');
const router=express.Router();
router.get("/",(req,res)=>{
    controller.read(req,res,registerSchema);
});
router.post("/",(req,res)=>{
   controller.create(req,res,registerSchema);
});
router.put("/:id",(req,res)=>{
   controller.update(req,res,registerSchema);
});
router.delete("/:id",(req,res)=>{
    controller.remove(req,res,registerSchema);
})
module.exports=router;