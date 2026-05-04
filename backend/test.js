const express = require("express");
const app = express();
const TEST_PORT = 5001;

app.get("/", (req, res) => {
  res.send("Working");
});

app.listen(TEST_PORT, "0.0.0.0", () => {
  console.log(`Test server running on port ${TEST_PORT}`);
});
