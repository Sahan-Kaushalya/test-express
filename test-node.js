const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.url);

  if (req.url === "/test") {
    res.end("Hello Test Page");
  } else if (req.url === "/car") {
    res.end("Hello car Page");
  } else {
    res.end("Hello Ishara");
  }
});

server.listen(8000, "localhost", () => {
  console.log("Server is Started !");
});
// node routing