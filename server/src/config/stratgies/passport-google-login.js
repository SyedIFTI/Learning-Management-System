const { Student } = require('../../models/student.model');

var GoogleStrategy = require('passport-google-oauth20').Strategy;

module.exports = (passport)=>{
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:3000/auth/google/callback"//give server url
  },
  async(accessToken, refreshToken, profile,done)=>{
    try {

      console.log('profile',profile)
      const user  = await Student.findOneAndUpdate({googleId:profile?.id},
        {
          firstName:profile.name,
          email:profile.emails[0].value,
          avatar:profile.photos[0].value
        },
        {upsert:true},{new:true}
      )
      done(null,user)
    } catch (error) {
        done(error,null)
    }
  }
 
));
}