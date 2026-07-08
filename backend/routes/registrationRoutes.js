import express from 'express'
import { registerEvent, cancelRegistration, getMyRegistrations, getEventParticipants } from '../controllers/registrationController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', protect, registerEvent)
router.delete('/:id', protect, cancelRegistration)
router.get('/me', protect, getMyRegistrations)
router.get('/event/:eventId', protect, getEventParticipants)

export default router
