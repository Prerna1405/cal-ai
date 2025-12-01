import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/smartfoodlens")
  .then(() => console.log("Mongo Connected"))
  .catch(err => console.log(err));

import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";

app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on 0.0.0.0:5000");
});
