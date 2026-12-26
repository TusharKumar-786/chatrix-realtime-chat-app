import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";

import connectDB from "./lib/db.js"

const app = express();

const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL;

// Middlewares
app.use(express.json());

app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

app.use(clerkMiddleware());

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({ ok: true });
});

// Start Server through this point
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer()