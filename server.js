const express = require("express");
const cors = require("cors");
const app = express();
const Router = require("./api/Router");

app.use(cors({
  origin: "http://127.0.0.1:5500"
}));

app.use("/profiles", express.static("profiles"));
app.use(Router);

app.listen(3000, () => {
  console.log(" Server connected");
});
