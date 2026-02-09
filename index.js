

import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import postRoutes from "./routes/postRoutes.js";



const app = express();


app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
 .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/", postRoutes);

console.log("URI:", process.env.MONGO_URI);

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
