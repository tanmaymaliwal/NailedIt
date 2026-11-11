import express from "express";
import proxy from "express-http-proxy";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";


dotenv.config();    
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(morgan("dev"));
const PORT = process.env.PORT ;

app.get("/", (req, res) => {
    res.send("Hello from Gateway");
}
);

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL,{
    proxyReqPathResolver: (req) => req.originalUrl,
  })
);

app.listen(PORT, () => {
    console.log(`Gateway server is running on port ${PORT}`);
});