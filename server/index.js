import express from 'express';
import cors from 'cors';
import axios from 'axios';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {Server} from 'socket.io';
import http from 'http';

dotenv.config();

const app = express();
const server = http.createServer(app);
app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
    res.json({ message: 'Server is running' });
});
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});



app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/document', documentRoutes);


mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err.message));

  // Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});


const onlineUsers = new Map();

io.use(verifySocket); 

io.on('connection', (socket) => {
  const userId = socket.userId;
  if (userId) {
    onlineUsers.set(userId, socket.id);
    io.emit('onlineUsers', Array.from(onlineUsers.keys()));
  }

  socket.on('joinRoom', ({ roomId }) => {
    socket.join(roomId);
  });

  socket.on('leaveRoom', ({ roomId }) => {
    socket.leave(roomId);
  });

  socket.on('sendMessage', (payload) => {
    
    io.to(payload.chatId).emit('newMessage', payload);
  });

  socket.on('doc:update', (payload) => {
    
    socket.to(payload.docId).emit('doc:remoteUpdate', payload);
  });

  socket.on('disconnect', () => {
    for (const [uid, sid] of onlineUsers.entries()) {
      if (sid === socket.id) onlineUsers.delete(uid);
    }
    io.emit('onlineUsers', Array.from(onlineUsers.keys()));
  });
});