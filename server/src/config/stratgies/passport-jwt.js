import { Student } from "../../models/student.model"
import JwtStrategy  from ('passport-jwt').Strategy,
const cookieExtracter = req=>req.cookies?.token
module.exports = (passport)=>{
passport.use(new JwtStrategy({
    jwtFromRequest:cookieExtracter,
    secretOrKey:"HOTDOG"
},async(payload,done)=>{
    try {
        const user  = await Student.findById(payload.sub)
        if(user){
            done(null,user)
        }
        else{
            done(null,false)
        }
    } catch (error) {
        done (error,false)
    }
}))
}