import Registration from '../models/Registration.js'
import Event from '../models/Event.js'

export const registerEvent = async (req, res) => {
  const { eventId } = req.body

  if (!eventId) {
    return res.status(400).json({ message: 'Event ID is required' })
  }

  const event = await Event.findById(eventId)
  if (!event) {
    return res.status(404).json({ message: 'Event not found' })
  }

  if (new Date() > new Date(event.registrationDeadline)) {
    return res.status(400).json({ message: 'Registration deadline has passed' })
  }

  const registration = await Registration.create({ student: req.user._id, event: eventId })
  event.participants.push(req.user._id)
  await event.save()

  res.status(201).json(registration)
}

export const cancelRegistration = async (req, res) => {
  const registration = await Registration.findById(req.params.id)
  if (!registration) {
    return res.status(404).json({ message: 'Registration not found' })
  }

  if (registration.student.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' })
  }

  registration.status = 'cancelled'
  await registration.save()

  await Event.findByIdAndUpdate(registration.event, { $pull: { participants: req.user._id } })

  res.json({ message: 'Registration cancelled' })
}

export const getMyRegistrations = async (req, res) => {
  const registrations = await Registration.find({ student: req.user._id })
    .populate('event', 'title date venue registrationDeadline')
    .populate('student', 'name email')

  res.json(registrations)
}

export const getEventParticipants = async (req, res) => {
  const registrations = await Registration.find({ event: req.params.eventId, status: 'registered' })
    .populate('student', 'name email department year profileImage')

  res.json(registrations)
}
