require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./connection");

const credentialsRoutes = require("./routes/Credentials");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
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
