const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 3000);
const demoFile = path.join(__dirname, "index.html");

const server = http.createServer((request, response) => {
  if (request.url === "/" || request.url === "/index.html") {
    fs.readFile(demoFile, (error, content) => {
      if (error) {
        response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("500 - Erreur interne du serveur");
        return;
      }

      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(content);
    });
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("404 - Page introuvable");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Demo server listening on http://127.0.0.1:${port}`);
});
