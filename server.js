const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const Post = mongoose.model("Post", {
  title: String,
  content: String
});

// Routes
app.post("/addPost", async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.send("Post added");
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

app.listen(5000, () => console.log("Server running on port 5000"));