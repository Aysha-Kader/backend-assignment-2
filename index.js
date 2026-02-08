import express from "express";
import mongoose from "mongoose";
import postRoutes from "./routes/postRoutes.js";

const app = express();


app.use(express.json());

// mongodb connection
mongoose 
  .connect(
    "mongodb+srv://nashra:nashra23@cluster0.63xiriz.mongodb.net/postsDB"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


app.use("/", postRoutes);

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
