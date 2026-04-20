const mongoose = require('mongoose');

const StudySessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date }, // Will be set when session ends
  duration: { type: Number, default: 0 }, // in minutes
  breaksTaken: { type: Number, default: 0 },
  continuousFocusTime: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('StudySession', StudySessionSchema);
