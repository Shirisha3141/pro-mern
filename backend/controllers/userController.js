import User from '../models/User.js'

export const updateUserProfile = async (req, res) => {
  const { name, department, year, profileImage } = req.body
  const user = await User.findById(req.user._id)

  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  user.name = name || user.name
  user.department = department || user.department
  user.year = year || user.year
  user.profileImage = profileImage || user.profileImage

  const updatedUser = await user.save()
  res.json({
    id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
    department: updatedUser.department,
    year: updatedUser.year,
    profileImage: updatedUser.profileImage,
    approved: updatedUser.approved,
  })
}
