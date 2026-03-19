import http from "node:http";
import fs from "node:fs/promises";

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "text/plain");
    res.end("Method Not Allowed\n");
    return;
  }

  let filePath = null;

  if (url === "/" || url === "/home") {
    filePath = "./pages/home.html";
  } else if (url === "/contact") {
    filePath = "./pages/contact.html";
  }

  if (filePath) {
    try {
      const data = await fs.readFile(filePath, "utf8");
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(data);
    } catch (err) {
      console.error(err);
      res.statusCode = 500;
      res.setHeader("Content-Type", "text/plain");
      res.end("Internal Server Error\n");
    }
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("404 Not Found\n");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://127.0.0.1:${PORT}/`);
});
