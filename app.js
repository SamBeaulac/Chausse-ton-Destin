const express = require("express");
const path = require("path");
const http = require("http");

const app = express();
const port = 8080;
const url = `http://localhost:${port}/`;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views", "pages"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const server = http.createServer(app);
const io = require("socket.io")(server);

const indexRouter = require("./routes/index")(io);

const routes = {
  root: {
    path: "/",
    router: indexRouter,
  },
};

for (const key in routes) {
  const obj = routes[key];
  const path = obj.path;
  const route = obj.router;
  app.use(path, route);
}

app.use(function (req, res) {
  res.status(404).render("404");
});

server.listen(port, function () {
  console.log(`Listening on : ${url}`);
});

io.sockets.on("connection", function (socket) {});
