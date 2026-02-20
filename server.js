const http = require("http");
const next = require("next");

const port = Number(process.env.PORT || 3000);
const host = "0.0.0.0";

const app = next({
  dev: false,
  hostname: host,
  port,
});

const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    http
      .createServer((req, res) => {
        handle(req, res);
      })
      .listen(port, host, () => {
        console.log(`Ecuashyri web running on http://${host}:${port}`);
      });
  })
  .catch((error) => {
    console.error("Error starting Next.js server:", error);
    process.exit(1);
  });
