const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./src/config/db");
const noteRoutes = require("./src/routes/noteRoutes")
const app = express();

//database connection
connectDB();

//middlewares
app.use(cors());
app.use(express.json());

//routes
app.use("/api/notes",noteRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
})
