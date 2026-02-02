import {Router} from 'express'
import { BuyCourse, BuyCoursesDetials, courseData, courseDetails, currentStudent, makeReview, stripeWebhook, studentLogin, studentlogout, studentRegister } from '../controllers/studentControllers/student.controller.js'
import { upload } from '../middlewares/multer.middleware.js'
import { verifyJWT } from '../middlewares/auth.middleware.js'
const router  = Router()
router.route("/register").post(upload.single("avatar"),studentRegister)
router.route("/login").post(studentLogin)
router.route("/logout").post(verifyJWT,studentlogout)
router.route("/current-student").post(verifyJWT,currentStudent)
router.route("/make-review/:courseId").post(verifyJWT,makeReview)
router.route("/course").post(courseData)
router.route("/course/:courseId").post(courseDetails)
router.route("/buy-course").post(verifyJWT,BuyCourse)
router.route("/buy-courses-details").post(verifyJWT,BuyCoursesDetials)

export default router