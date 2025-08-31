import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDb from './database/db.js';
import userRoutes from './routes/userRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);


const startServer = async () => {
    try {
        await connectDb(); 
        console.log("MongoDB connected");

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
    }
};

startServer();
