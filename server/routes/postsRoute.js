const express = require("express");
const router = express.Router();

const postsController = require("../controllers/postsController");
const auth = require("../middleware/auth");

// GET semua post (tanpa login)
router.get("/", postsController.getAll);

// CREATE post (wajib login)
router.post("/", auth, postsController.create);

// UPDATE post (wajib login)
router.put("/:id", auth, postsController.update);

// DELETE post (wajib login)
router.delete("/:id", auth, postsController.delete);

module.exports = router;
