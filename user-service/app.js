const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "CloudForge DevOps Platform Running 🚀" });
});

app.listen(3000, () => {
  console.log("CloudForge server running on port 3000");
});