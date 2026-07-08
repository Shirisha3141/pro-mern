import express from 'express'
import { getAllUsers, deleteUser, approveOrganizer, getDashboardStats } from '../controllers/adminController.js'
import { protect } from '../middleware/authMiddleware.js'
import { authorize } from '../middleware/roleMiddleware.js'

const router = express.Router()

router.use(protect, authorize('admin'))

router.get('/users', getAllUsers)
router.delete('/users/:id', deleteUser)
router.put('/organizers/:id/approve', approveOrganizer)
router.get('/dashboard', getDashboardStats)

export default router
