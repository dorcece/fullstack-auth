const { Item } = require("../models");

module.exports = {
  async getItems(req, res) {
    try {
      const items = await Item.findAll();
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getItemById(req, res) {
    try {
      const item = await Item.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: "Item not found" });
      res.json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async createItem(req, res) {
    try {
      const { name, stock } = req.body;
      const item = await Item.create({ name, stock });

      res.json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async updateItem(req, res) {
    try {
      const { name, stock } = req.body;

      const item = await Item.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: "Item not found" });

      await item.update({ name, stock });

      res.json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async deleteItem(req, res) {
    try {
      const item = await Item.findByPk(req.params.id);
      if (!item) return res.status(404).json({ message: "Item not found" });

      await item.destroy();
      res.json({ message: "Item deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
