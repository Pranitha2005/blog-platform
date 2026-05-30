const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");
const postSchema = new mongoose.Schema(
{
    title: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
},
{
    timestamps: true
}
);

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

module.exports = mongoose.model("Post", postSchema);