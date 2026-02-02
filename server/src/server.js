import dotenv from 'dotenv'
import { DbConnection } from './db/db.connection.js'
import { app } from './app.js'
import { PORT } from './constants.js'
dotenv.config({
    path:"/.env"
})
import passport from './config/passport.js';
DbConnection().then(()=>{
    app.on('Error',(error)=>{
        console.log("ERROR: ",error)
    })
    app.listen(PORT , ()=>{
        console.log(`The Server is Running on PORT ${PORT}`)
    })
}).catch((err)=>{
    console.log("Server Connection Failed")
})
