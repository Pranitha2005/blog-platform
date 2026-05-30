const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, async (req, res) => {

    try {

        const post = await Post.create({
            title: req.body.title,
            content: req.body.content,
            author: req.user.id
        });

        res.status(201).json(post);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

router.get("/", async (req, res) => {

    const posts = await Post.find()
        .populate("author", "name email");

    res.json(posts);

});

router.get("/:id", async (req, res) => {

    const post = await Post.findById(req.params.id)
        .populate("author", "name email");

    res.json(post);

});

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;

    const updatedPost = await post.save();

    res.json(updatedPost);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    await post.deleteOne();

    res.json({
      message: "Post deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});
module.exports = router;