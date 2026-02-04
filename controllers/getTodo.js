const Todo = require('../models/Todo');

exports.getTodo = async(req,res)=>{
    try{
        const todos = await Todo.find({})
        res.status(200).json({
            success:true,
            data:todos,
            message:"fetched successfully"
        })
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json({
            success:false,
            data:"internalServer Error",
            message:err.message
        })
    }
}

exports.getTodoById = async(req,res)=>{
    try{
        const id = req.params.id;
        const todos = await Todo.findById({_id:id});;
        if(!todos){
            return res.status(404).json({
               success:false,
               message:"no data found with that id"
            })
        }
        res.status(200).json({
            success:true,
            data:todos,
            message:"fetched successfully by ID"
        })
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json({
            success:false,
            data:"internalServer Error",
            message:err.message
        })
    }
}