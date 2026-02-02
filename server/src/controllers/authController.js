import jwt from 'jsonwebtoken'
const googleCallback = (req,res)=>{
try {
    const token = jwt.sign({sub:req.user._id},"HOTDOG",{expiresIn:'1h'})
    req.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:'lax'
    })
    res.redirect(`${process.env.CLIENT_URL}/success-login?access_token-${token}`)
} catch (error) {
    console.error("Error during callback",error)
}
}
const getuser = (req,res)=>{
    if(!req.user) return res.status(200).json({message:"User is not found"})
    res.status(200).json({user:req.user})
}
export default {googleCallback,getuser}