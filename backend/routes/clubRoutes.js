import express from 'express'
import { getClubs, createClub, updateClub, deleteClub } from '../controllers/clubController.js'
import { protect } from '../middleware/authMiddleware.js'
import { authorize } from '../middleware/roleMiddleware.js'
import { uploadImage } from '../middleware/uploadMiddleware.js'

const router = express.Router()

router.get('/', getClubs)
router.post('/', protect, authorize('admin', 'organizer'), uploadImage.single('logo'), createClub)
router.put('/:id', protect, authorize('admin', 'organizer'), uploadImage.single('logo'), updateClub)
router.delete('/:id', protect, authorize('admin', 'organizer'), deleteClub)

export default router
