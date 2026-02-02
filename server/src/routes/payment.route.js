import {Router} from 'express'
import { verifyPayment } from '../controllers/payment/payment.controller.js'
const router = Router()

router.route("/verify-session").get(verifyPayment)
 
export default router