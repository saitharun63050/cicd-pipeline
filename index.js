const http = require("http");

http.createServer((req, res) => {
  res.write("New GitLab CI/CD Pipeline 🚀");
  res.end();
}).listen(3000);

