import Club from '../models/Club.js'

export const getClubs = async (req, res) => {
  const clubs = await Club.find().populate('organizers', 'name email role')
  res.json(clubs)
}

export const createClub = async (req, res) => {
  const { clubName, description, facultyCoordinator } = req.body
  const logo = req.file ? `/uploads/${req.file.filename}` : undefined

  if (!clubName || !description) {
    return res.status(400).json({ message: 'Club name and description are required' })
  }

  const existing = await Club.findOne({ clubName })
  if (existing) {
    return res.status(400).json({ message: 'Club already exists' })
  }

  const club = await Club.create({ clubName, description, facultyCoordinator, logo })
  res.status(201).json(club)
}

export const updateClub = async (req, res) => {
  const club = await Club.findById(req.params.id)
  if (!club) {
    return res.status(404).json({ message: 'Club not found' })
  }

  const { clubName, description, facultyCoordinator, organizers } = req.body
  const logo = req.file ? `/uploads/${req.file.filename}` : club.logo

  club.clubName = clubName || club.clubName
  club.description = description || club.description
  club.facultyCoordinator = facultyCoordinator || club.facultyCoordinator
  club.logo = logo
  club.organizers = organizers || club.organizers

  const updatedClub = await club.save()
  res.json(updatedClub)
}

export const deleteClub = async (req, res) => {
  const club = await Club.findById(req.params.id)
  if (!club) {
    return res.status(404).json({ message: 'Club not found' })
  }

  await club.remove()
  res.json({ message: 'Club deleted successfully' })
}
