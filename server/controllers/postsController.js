const { Posts, User } = require("../models");

module.exports = {
  async getAll(req, res) {
    try {
      const posts = await Posts.findAll({
        include: [
          {
            model: User,
            as: "user",
            attributes: ["username", "email"]
          }
        ],
      });

      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const post = await Posts.findByPk(req.params.id, {
        include: [
          {
            model: User,
            as: "user",
            attributes: ["username", "email"]
          }
        ],
      });

      if (!post) return res.status(404).json({ message: "Post not found" });

      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const { title, content } = req.body;

      // userId diambil dari authMiddleware
      const post = await Posts.create({
        title,
        content,
        userId: req.user.id,
      });

      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { title, content } = req.body;

      const post = await Posts.findByPk(req.params.id);
      if (!post) return res.status(404).json({ message: "Post not found" });

      if (post.userId !== req.user.id)
        return res.status(403).json({ message: "Not allowed" });

      await post.update({ title, content });

      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const post = await Posts.findByPk(req.params.id);

      if (!post) return res.status(404).json({ message: "Post not found" });

      if (post.userId !== req.user.id)
        return res.status(403).json({ message: "Not allowed" });

      await post.destroy();

      res.json({ message: "Post deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
