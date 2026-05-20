const express = require("express");
const router = express.Router();

const {
  createNote,
  getAllNotes,
  deleteNotes,
  updateNote,
} = require("../controllers/noteController");

router.route("/").post(createNote).get(getAllNotes);
router.route("/:id").delete(deleteNotes).put(updateNote);

module.exports = router;
