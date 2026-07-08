import express from 'express'
import { createEvent, getEvents, getEventById, updateEvent, deleteEvent } from '../controllers/eventController.js'
import { protect } from '../middleware/authMiddleware.js'
import { authorize } from '../middleware/roleMiddleware.js'
import { uploadImage } from '../middleware/uploadMiddleware.js'

const router = express.Router()

router.get('/', getEvents)
router.get('/:id', getEventById)
router.post('/', protect, authorize('admin', 'organizer'), uploadImage.single('poster'), createEvent)
router.put('/:id', protect, authorize('admin', 'organizer'), uploadImage.single('poster'), updateEvent)
router.delete('/:id', protect, authorize('admin', 'organizer'), deleteEvent)

export default router
