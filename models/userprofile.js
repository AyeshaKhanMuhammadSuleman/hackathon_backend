const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  link: String,
});

const UserProfileSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  projects: [projectSchema],
  github: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    unique: true,
  },
});

module.exports = mongoose.model('UserProfile', UserProfileSchema);
