require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // In production, restrict this
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

app.use(cors());
app.use(express.json());

// Set up io available in req objects
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Avoid crash if routes are not implemented yet by adding dummy ones for now or actual ones later
try {
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/tasks', require('./routes/tasks'));
  app.use('/api/study', require('./routes/study'));
  app.use('/api/ai', require('./routes/ai'));
} catch (e) {
  console.log('Routes not fully implemented yet');
}

// MongoDB connection
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 2000 });
      console.log('Standard MongoDB connected smoothly.');
    } catch(err) {
      console.log('Standard MongoDB unavailable. Starting in-memory instance for seamless usage...');
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      // Disconnect failed previous attempt safely
      await mongoose.disconnect();
      await mongoose.connect(mongoUri);
      console.log('MongoDB Memory Server connected securely.');
    }
  } catch (err) {
    console.log('Database connection error:', err);
  }
};
connectDB();

// Socket.io for Real-Time Dashboard updates
io.on('connection', (socket) => {
  console.log('New real-time client connected:', socket.id);
  
  socket.on('subscribe', (userId) => {
    socket.join(userId);
    console.log(`User ${userId} subscribed to real-time updates`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
