const express = require("express");
const cors = require("cors");
const os = require("os");

const app = express();

app.use(cors())


app.get("/hello", (req, res) => {
  const username = os.hostname();

  return res.status(200).send({
    username
  });
});

app.post("/shutdown", (req, res) => {
  console.log("shut down");
  process.exit(0);

  return res.status(204).send();
})

app.listen(16967, "0.0.0.0", () => {
  console.log("Server listening");
});