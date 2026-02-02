import {Router} from 'express'
import {courseDetail, createChapter, createCourse, createLecture, createSubject, currentTeacher, getChapterDetails, getCourse, getLectureDetails, getSubjectDetails, teacherLogin, teacherLogout, teacherRegister} from '../controllers/teacherControllers/teacher.controller.js'
import { teacherActions, verifyJWT } from '../middlewares/auth.middleware.js'
import { upload } from '../middlewares/multer.middleware.js'
const router = Router()
router.route("/register").post(upload.single("avatar"),teacherRegister)
router.route("/login").post(teacherLogin)
router.route("/logout").post(verifyJWT,teacherLogout)
router.route("/current-teacher").post(verifyJWT,currentTeacher)
router.route("/create-course").post(teacherActions,upload.single("courseImage"),createCourse)
router.route("/create-subject/:courseId").post(teacherActions,createSubject)
router.route("/create-chapter/:subjectId").post(teacherActions,createChapter)
router.route("/create-lecture/:chapterId").post(teacherActions,upload.single("lectureVideo"),createLecture)
router.route("/get-course").post(verifyJWT,getCourse)
router.route("/get-subject/:courseId").post(verifyJWT,getSubjectDetails)
router.route("/get-chapter/:subjectId").post(verifyJWT,getChapterDetails)
router.route("/get-lecture/:chapterId").post(verifyJWT,getLectureDetails)
router.route("/course-details").post(verifyJWT,courseDetail)



export  default router