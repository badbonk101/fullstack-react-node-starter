import express from "express";
import cors from "cors";
import authRoute from "./src/routes/auth.route.js";

const app = express();

app.use(
  cors({
    origin: process.env.VITE_FRONTEND_URL, // React dev server
    credentials: true,
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

app.use(express.json());
app.use("/api/auth", authRoute);

export default app;
