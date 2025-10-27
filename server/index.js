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
const connectDB = async () => {
    {
        try {
            const conn = await mongoose.connect(process.env.MONGO_URI);
            if (conn) {
                console.log('MongoDB connected');
    }
        } catch (error) {
            console.error(`Error: ${error.message}`);
            
        }
    }
};

// routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/document', documentRoutes);