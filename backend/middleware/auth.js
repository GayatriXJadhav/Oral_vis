const jwt=require('jsonwebtoken');
const JWT_SECRET=process.env.JWT_SECRET;

function authMiddleware( req, res, next){
    const token=req.cookies?.token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);
    if(!token) return res.status(401).json({msg:"No token provided"});

    try {
        const decoded=jwt.verify(token,JWT_SECRET);
        req.user=decoded;
        next();

    }
    catch(err){
        return res.status(401).json({msg:'Invalid or expired token'});
    }
}

function roleMiddleware(roles=[]){
  return (req,res,next)=>{
     if (!roles.includes(req.user.role)) return res.status(403).json({ msg: 'Forbidden' });
    next();
  }
}
module.exports={authMiddleware,roleMiddleware};