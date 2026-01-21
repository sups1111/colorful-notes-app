const express = require("express");
const router = express.Router();
const db = require("./db");

// ADD NOTE
router.post("/notes", (req, res) => {
  const { title, content } = req.body;

  const sql = "INSERT INTO notes (title, content) VALUES (?, ?)";
  db.query(sql, [title, content], (err, result) => {
    if (err) {
      return res.status(500).send("Error adding note");
    }
    res.send("Note added successfully ✅");
  });
});

// GET ALL NOTES
router.get("/notes", (req, res) => {
  const sql = "SELECT * FROM notes ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).send("Error fetching notes");
    }
    res.json(results);
  });
});

// DELETE NOTE
router.delete("/notes/:id", (req, res) => {
  const sql = "DELETE FROM notes WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) {
      return res.status(500).send("Error deleting note");
    }
    res.send("Note deleted 🗑️");
  });
});

module.exports = router;
