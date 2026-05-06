const Comment = require("../models/Comment");

// ADD COMMENT
exports.addComment = async (req, res) => {
  try {
    const { text, post } = req.body;

    if (!text || !post) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const comment = await Comment.create({
      text,
      post,
      user: req.user.id
    });

    res.status(201).json({
      success: true,
      data: comment
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET COMMENTS
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId
    }).populate("user", "name");

    res.status(200).json({
      success: true,
      data: comments
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};