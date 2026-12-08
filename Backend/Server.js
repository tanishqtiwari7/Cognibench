require("dotenv").config();
require("./config");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { connectDB } = require("./connection");

const credentialsRoutes = require("./routes/Credentials");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(["/login", "/signup"], rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false }));
app.use(express.json());

async function start() {
  try {
    await connectDB(
      process.env.MONGO_URL || "mongodb://localhost:27017/cognibench"
    );
    console.log("MongoDB connected");

    app.use("/", credentialsRoutes);

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
