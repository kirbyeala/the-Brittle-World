const Post = require("../models/Post");

// CREATE
exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      ...req.body,
      author: req.user.id
    });

    res.status(201).json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
exports.getPosts = async (req, res) => {
  const posts = await Post.find().populate("author", "name");
  res.json({ success: true, data: posts });
};

// GET ONE
exports.getPost = async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author", "name");

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json({ success: true, data: post });
};

// ✅ UPDATE (OWNER ONLY — ADMIN NOT ALLOWED)
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Only the owner can update this post"
      });
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;

    await post.save();

    res.json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ DELETE (OWNER OR ADMIN)
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (
      post.author.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not allowed to delete this post"
      });
    }

    await post.deleteOne();

    res.json({ success: true, message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};