import mongoose from 'mongoose'

const clubSchema = new mongoose.Schema(
  {
    clubName: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    logo: { type: String },
    facultyCoordinator: { type: String },
    organizers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
)

const Club = mongoose.model('Club', clubSchema)
export default Club
