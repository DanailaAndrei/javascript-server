const express = require("express");
const app = express();
const fs = require('fs');
const PORT = 8080;

function read(fileName, req, res){
  fs.readFile(fileName, (err, data) => {
    if (err) {
        res.writeHead(500, {"content-type": "text/plain"});
        res.end('server error');
        return;
    }
    else {
        res.writeHead(200, {"content-type": "text/html"});
        res.end(data);
    }
  });
}

app.get("/", (req, res) => {
  read('index.html', req, res);
});

app.get("/about", (req, res) => {
  read('about.html', req, res);
});

app.get("/contact-me", (req, res) => {
  read('contact-me.html', req, res);
});

app.get("/{*splat}", (req, res) => {
  read('404.html', req, res);
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
