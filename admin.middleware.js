const User=require('../models/user.model');

exports.isAdmin=async(req,res,next)=>{
  try{
    const user=await User.findById(req.user.id);
    if(!user || user.role!=='admin'){
      return res.status(403).json({message:"Access denied"});
    }
    next();
  }catch(err){
    return res.status(500).json({message:"Error checking admin status"});
  }
};