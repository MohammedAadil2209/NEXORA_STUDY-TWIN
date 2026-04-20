const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  preferences: {
    focusGoal: { type: Number, default: 4 }, // hours per day
    breakInterval: { type: Number, default: 50 } // minutes
  },
  analytics: {
    focusScore: { type: Number, default: 100 },
    burnoutRisk: { type: Number, default: 0 }
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
