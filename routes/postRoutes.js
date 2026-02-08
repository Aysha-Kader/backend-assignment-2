import express from "express";
import Post from "../models/Post.js";

const router = express.Router();


// GET  posts
router.get("/getPosts", async (req, res)  => {
  const posts = await Post.find();
  res.json(posts);
});


// ADD a pOst
router.post("/addPosts", async (req, res) => {
  const newPost = new Post({
    title: req.body.title,


    content: req.body.content,
  });

  await newPost.save();
  res.json({ message: "Post added successfully" });
});


// deleting a post
router.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id) ;
  res.json({ message: "Post deleted successfully" });
});


// updating a post
router.patch("/post/:id", async (req, res) => {
  await Post.findByIdAndUpdate (req.params.id, req.body);
  res.json({ message: "Post updated successfully" });
});

export default router;
