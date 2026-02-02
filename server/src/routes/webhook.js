import express,{Router} from 'express'
import { stripeWebhook } from '../controllers/studentControllers/student.controller.js'
const router  = Router()
router.route("/").post(express.raw({ type: 'application/json' }),stripeWebhook)
export default router