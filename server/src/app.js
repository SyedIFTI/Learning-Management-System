import express from 'express'
import cors  from 'cors'
import studentRoute from './routes/student.route.js'
import teacherRoute from './routes/teacher.route.js'
import cookieParser from 'cookie-parser'
import globalerrorHandler from './middlewares/globalerrorHandler.middleware.js'
import webhook from './routes/webhook.js'
import PaymentRoute from './routes/payment.route.js'
const app = express()
app.use(cors({
    origin : "http://localhost:5173",
    credentials: true
}))
app.use("/webhook-event",webhook)
app.use(express.json({limit:'16kb'}))
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'))
app.use(cookieParser())
app.use("/api/v1/student",studentRoute)
app.use("/api/v1/teacher",teacherRoute)
app.use("/api/payment",PaymentRoute)
app.use(globalerrorHandler)
export {app}