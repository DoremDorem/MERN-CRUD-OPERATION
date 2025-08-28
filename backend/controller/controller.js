const dbService=require('../services/db.service');
const read=async (req,res,schema)=>{
    try{
       const dbRes=await dbService.readRecord(schema);
       res.status(200).json({
        message:'Rcord reading',
        dbRes
       })
    }catch(err){
        res.status(424).json({
            message:'Unabled to get data',
            error:err
        });
    }
}
const create=async (req,res,schema)=>{
    try{
        const data=req.body;
        const dbRes=await dbService.createRecord(data,schema);
        res.status(200).json({
         message:'Record created',
         data:dbRes
        })
     }catch(err){
         res.status(424).json({
             message:'Unabled to create data',
             error:err
         });
     }
}
const update=async (req,res,schema)=>{
    try{
        const data=req.body;
        const id=req.params.id;
        const dbRes=await dbService.updateRecord(id,data,schema);
        res.status(200).json({
         message:'Record updated',
         data:dbRes
        })
     }catch(err){
         res.status(424).json({
             message:'Unabled to update data',
             error:err
         });
     }
}
const remove=async (req,res,schema)=>{
    try{
        const id=req.params.id;
        const dbRes=await dbService.removeRecord(id,schema);
        res.status(200).json({
         message:'Record deleted',
         data:dbRes
        })
     }catch(err){
         res.status(424).json({
             message:'Unabled to delete data',
             error:err
         });
     }
}

module.exports={
    read,
    create,
    update,
    remove
}
