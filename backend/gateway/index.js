import "dotenv/config";
import express from "express";
import proxy from "express-http-proxy";
import morgan from "morgan";
import cors from "cors";
import { clerkMiddleware, getAuth } from "@clerk/express";
import { getCurrentUser } from "./controllers/user.controller.js";
import { cacheUser } from "./lib/userCache.js";
import { isAuth } from "./middleware/isAuth.js";
import { proxyWithHeaders } from "./utils/proxyWithHeaders.js";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

app.use(morgan("dev"));
app.use(clerkMiddleware());   // must come before any route that uses getAuth

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("Hello from Gateway");
});

app.use(
  "/api/auth",
  proxy(process.env.AUTH_SERVICE_URL, {
    proxyReqPathResolver: (req) => req.originalUrl,

    // Runs on the auth service's response, before it goes back to the browser
    userResDecorator: async (proxyRes, proxyResData, userReq) => {
      try {
        if (userReq.originalUrl === "/api/auth/login" && proxyRes.statusCode === 200) {
          const { userId } = getAuth(userReq);
          const user = JSON.parse(proxyResData.toString("utf8"));
          if (userId) await cacheUser(userId, user);
        }
      } catch (err) {
        console.error("Could not cache user:", err.message);
      }
      return proxyResData; // send the response to the browser unchanged
    },
  })
);
app.use("/api/resume",isAuth, proxyWithHeaders(process.env.RESUME_SERVICE_URL));
app.use("/api/interview",isAuth, proxyWithHeaders(process.env.INTERVIEW_SERVICE_URL));
app.get("/api/me", isAuth, getCurrentUser);
app.use("/api/roadmap",isAuth ,proxyWithHeaders(process.env.ROADMAP_SERVICE_URL))
app.use("/api/billing",isAuth ,proxyWithHeaders(process.env.BILLING_SERVICE_URL))
app.listen(PORT, () => {
  console.log(`Gateway server is running on port ${PORT}`);
});