import express from "express";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";
//import routes
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";

config();
connectDB();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//API routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);

const PORT = 5001;
const server = app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.error(`Error unhandled rejection: ${err.message}`);
  disconnectDB();
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
  console.error(`Error uncaught: ${err.message}`);
  disconnectDB();
  server.close(() => process.exit(1));
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully");
  disconnectDB();
  server.close(() => console.log("Process terminated"));
});
