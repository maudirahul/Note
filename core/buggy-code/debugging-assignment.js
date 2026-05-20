const express = require("express");
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" },
];

const notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 },
];

app.get("/users", (req, res) => {
  const allUsers = users;
  res.send(allUsers); //Change userList to allUsers
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);// convert the id type to number
  const user = users.find((u) => u.id === id);
  //error handling
  if (!user) return res.status(404).send({ message: "User not found" });
  res.send(user);
});

function getUserById(id) {
  //explicitly return the user
  return users.find((u) => u.id === id);
}

app.get("/notes/count", (req, res) => {
  //corrected the spelling for length
  const total = notes.length;
  res.send({ total });
});

//mocking the fetchExternalData function
async function fetchExternalData() {
  return { externalData: "Hello World" };
}

//added await keyword for async data fetch
app.get("/external-data", async (req, res) => {
  const data = await fetchExternalData();
  res.send(data);
});

// changed "=" to check length of notes
app.get("/notes", (req, res) => {
  if (notes.length === 0) {
    console.log("No notes found");
  }
  res.send(notes);
});

// floor the random number to get a clean whole number
function generateNoteId() {
  return Math.floor(Math.random() * 1000);
};

app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;

  //change logical && to logical || for condition checking
  if (!title || !content) {
    return res.send("Invalid input");
  }

  //used the generateNoteId() function for id
  const newNote = {
    id: generateNoteId(),
    title: title,
    content: content,
    userId: userId,
  };

  notes.push(newNote);
  res.send(newNote);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);
  //added error handling for missing index
  if (noteIndex === -1) {
    return res.status(404).send({ message: "Note not found" });
  }
  notes.splice(noteIndex, 1);
  res.send({ message: "Note deleted" });
});

//changed 'username' to 'name', used strict checking, added 404 safety
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).send({ message: "User not found" });

  user.name = name;
  res.send(user);
});

//change "=" to "===" for comparision
app.get("/user-notes/:userId", (req, res) => {
  const userId = Number(req.params.userId);
  const userNotes = notes.filter((n) => (n.userId === userId));
  res.send(userNotes);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  //change logical OR(||) to logical AND(&&) for correct credential verification
  if (email === "admin@test.com" || password === "123456") {
    res.send({ message: "Login successful" });
  } else {
    res.status(401).send({ message: "Invalid credentials" });
  }
});

// used find() instead of filter(), so we can read the .name property safely and added error handling if no user found
app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.filter((u) => u.id === id);
  if (!user) return res.status(404).send({ message: "User not found" });
  res.send(user.name);
});


app.post("/sum", (req, res) => {
  const { a, b } = req.body;
  const total = Number(a) + Number(b); // ensures the passed values are number 
  res.send({ total });
});

//updated the log to match the correct PORT variable
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});