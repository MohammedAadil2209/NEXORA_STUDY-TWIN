const express = require('express');
const router = express.Router();
const StudySession = require('../models/StudySession');
const User = require('../models/User');
const auth = require('../middlewares/auth');

// Start a session
router.post('/start', auth, async (req, res) => {
  try {
    const { subject } = req.body;
    const session = new StudySession({
      userId: req.user.id,
      subject,
      startTime: new Date()
    });
    await session.save();
    res.json(session);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// End a session and calculate analytics
router.post('/end/:id', auth, async (req, res) => {
  try {
    const session = await StudySession.findById(req.params.id);
    if (!session) return res.status(404).json({ msg: 'Session not found' });
    if (session.userId.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    session.endTime = new Date();
    session.duration = Math.round((session.endTime - session.startTime) / 60000); // minutes
    
    // Simulate some logic for breaks/continuous time for now
    session.continuousFocusTime = session.duration; // Assuming no recorded breaks for simplicity
    
    await session.save();

    // Update User Analytics
    const user = await User.findById(req.user.id);
    // Simple logic updates
    if (session.duration > 120 && session.breaksTaken === 0) {
      user.analytics.burnoutRisk = Math.min(100, user.analytics.burnoutRisk + 20);
    } else {
      user.analytics.burnoutRisk = Math.max(0, user.analytics.burnoutRisk - 5);
    }
    
    await user.save();

    if(req.io) req.io.to(req.user.id).emit('analytics_updated', user.analytics);

    res.json({ session, analytics: user.analytics });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get user sessions
router.get('/', auth, async (req, res) => {
  try {
    const sessions = await StudySession.find({ userId: req.user.id }).sort({ startTime: -1 });
    res.json(sessions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
