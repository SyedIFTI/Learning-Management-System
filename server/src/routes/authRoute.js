import express from 'express'
import passport from 'passport'
const router = express.Router()
import googleCallback from '../controllers/authController.js'
import authController from '../controllers/authController.js'


router.get('/google',passport.authenticate('google',{scope:[
'profile','email'
]}))
router.get('/google/callback',passport.authenticate('google'

    ,{session:false},authController.googleCallback
))
router.get('/user',passport.authenticate('jwt',{session:false},authController.getuser))
router.post('/logout',(req,res)=>{
    req.clearCookie("token",{httpOnly:true,sameSite:"lax"})
    res.status(200).json({message:"User is logout"})
})
module.exports = router