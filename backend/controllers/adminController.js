import User from '../models/User.js'
import Club from '../models/Club.js'
import Event from '../models/Event.js'
import Registration from '../models/Registration.js'

export const getAllUsers = async (req, res) => {
  const users = await User.find().select('-password')
  res.json(users)
}

export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  await user.remove()
  res.json({ message: 'User deleted successfully' })
}

export const approveOrganizer = async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user || user.role !== 'organizer') {
    return res.status(404).json({ message: 'Organizer not found' })
  }

  user.approved = true
  await user.save()

  res.json({ message: 'Organizer approved successfully' })
}

export const getDashboardStats = async (req, res) => {
  const studentCount = await User.countDocuments({ role: 'student' })
  const organizerCount = await User.countDocuments({ role: 'organizer' })
  const clubCount = await Club.countDocuments()
  const eventCount = await Event.countDocuments()
  const registrationCount = await Registration.countDocuments({ status: 'registered' })

  res.json({
    studentCount,
    organizerCount,
    clubCount,
    eventCount,
    registrationCount,
  })
}
