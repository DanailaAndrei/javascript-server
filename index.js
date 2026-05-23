const http = require('node:http');
const fs = require('fs');

const server = http.createServer();

server.on('request', (request, res) => {
  let fileName = '404.html';

  if(request.url === '/')
    fileName = 'index.html';
  if(request.url === '/about')
    fileName = 'about.html';
  if(request.url === '/contact-me')
    fileName = 'contact-me.html';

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
});

server.listen(8080);