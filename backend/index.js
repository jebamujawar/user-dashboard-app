//Heroku code for backend deployment
const express = require("express");
const cors = require("cors");

const app = express();

// Heroku gives PORT automatically
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Heroku backend is running 🚀" });
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Heroku backend!" });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
