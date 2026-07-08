import Event from '../models/Event.js'
import Registration from '../models/Registration.js'

export const createEvent = async (req, res) => {
  const { title, description, category, venue, date, time, registrationDeadline, club } = req.body
  const poster = req.file ? `/uploads/${req.file.filename}` : undefined

  if (!title || !description || !venue || !date || !time || !registrationDeadline || !club) {
    return res.status(400).json({ message: 'Missing required event fields' })
  }

  const event = await Event.create({
    title,
    description,
    category,
    venue,
    date,
    time,
    registrationDeadline,
    poster,
    createdBy: req.user._id,
    club,
  })

  res.status(201).json(event)
}

export const getEvents = async (req, res) => {
  const events = await Event.find()
    .populate('createdBy', 'name email')
    .populate('club', 'clubName description')
  res.json(events)
}

export const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id)
    .populate('createdBy', 'name email')
    .populate('club', 'clubName description')
    .populate('participants', 'name email')

  if (!event) {
    return res.status(404).json({ message: 'Event not found' })
  }

  res.json(event)
}

export const updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) {
    return res.status(404).json({ message: 'Event not found' })
  }

  if (event.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' })
  }

  const { title, description, category, venue, date, time, registrationDeadline, club } = req.body
  const poster = req.file ? `/uploads/${req.file.filename}` : event.poster

  event.title = title || event.title
  event.description = description || event.description
  event.category = category || event.category
  event.venue = venue || event.venue
  event.date = date || event.date
  event.time = time || event.time
  event.registrationDeadline = registrationDeadline || event.registrationDeadline
  event.poster = poster
  event.club = club || event.club

  const updatedEvent = await event.save()
  res.json(updatedEvent)
}

export const deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) {
    return res.status(404).json({ message: 'Event not found' })
  }

  if (event.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' })
  }

  await Registration.deleteMany({ event: event._id })
  await event.remove()

  res.json({ message: 'Event deleted successfully' })
}
