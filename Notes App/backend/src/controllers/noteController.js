const Note = require("../models/note");

//create notes
exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const note = await Note.create({ title, content });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

//get all notes
exports.getAllNotes = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } },
        ],
      };
    }
    const notes = await Note.find(query).sort({ updatedAt: -1 });
    res.status(200).json(notes);
  } catch (err) {
    console.log(err);

    res.status(500).json({ error: "internal error" });
  }
};

//delete notes
exports.deleteNotes = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      res.status(404).json({ error: "note not found" });
    }
    res
      .status(200)
      .json({ message: "note deleted successfully", id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: "Server error while deleting note" });
  }
};

//update note
exports.updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title must not be empty" });
    }
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true, runValidators: true }
    );
    if (!note) return res.status(400).json({ error: "note not found" });
    res.status(200).json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
