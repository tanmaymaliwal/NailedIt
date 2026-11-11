import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./configs/db.js";
import { clerkMiddleware } from '@clerk/express'
import authRouter from "./routes/auth.route.js";

dotenv.config();    
const app = express();
app.use(express.json());

const PORT = process.env.PORT ;

app.use(clerkMiddleware())


app.get("/", (req, res) => {
    res.send("Hello from Auth Service");
}
);

app.use("/api/auth",authRouter);

app.listen(PORT, async () => {
    await connectDB();
    console.log(`Auth server is running on port ${PORT}`);
});