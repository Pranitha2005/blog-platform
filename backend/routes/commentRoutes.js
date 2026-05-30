const express = require("express");
const router = express.Router();

const Comment = require("../models/Comment");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/:postId", authMiddleware, async (req, res) => {

    try {

        const comment = await Comment.create({
            text: req.body.text,
            author: req.user.id,
            post: req.params.postId
        });

        res.status(201).json(comment);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

router.get("/:postId", async (req, res) => {

    try {

        const comments = await Comment.find({
            post: req.params.postId
        }).populate("author", "name");

        res.json(comments);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

router.delete("/:id", authMiddleware, async (req, res) => {

    try {

        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        await comment.deleteOne();

        res.json({
            message: "Comment deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

module.exports = router;