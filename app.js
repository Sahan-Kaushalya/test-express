const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello From the server!");
});

app.get("/test", (req, res) => {
  res.send("Test Page!");
});

app.listen(8000, () => {
  console.log("server connected OK !");
});
