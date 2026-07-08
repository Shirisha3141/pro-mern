import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'

const createTokenCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: 'lax',
  })
}

export const register = async (req, res) => {
  const { name, email, password, role, department, year } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' })
  }

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return res.status(400).json({ message: 'Email already in use' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'student',
    department,
    year,
    approved: role === 'organizer' ? false : true,
  })

  const token = generateToken(user._id, user.role)
  createTokenCookie(res, token)

  res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      year: user.year,
      profileImage: user.profileImage,
      approved: user.approved,
    },
    token,
  })
}

export const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const user = await User.findOne({ email })
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  if (user.role === 'organizer' && !user.approved) {
    return res.status(403).json({ message: 'Organizer account pending approval' })
  }

  const token = generateToken(user._id, user.role)
  createTokenCookie(res, token)

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      year: user.year,
      profileImage: user.profileImage,
      approved: user.approved,
    },
    token,
  })
}

export const logout = async (req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
  res.json({ message: 'Logged out successfully' })
}

export const getProfile = async (req, res) => {
  const user = req.user
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    year: user.year,
    profileImage: user.profileImage,
    approved: user.approved,
  })
}
