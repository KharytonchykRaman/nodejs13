const express = require("express");
const apiRouter = require("router");

const app = express();

app.use("/api/", apiRouter);

app.use("/public/", express.static(path.join(__dirname, "public")));
app.use() // not found

app.listen(3000, () => console.log("http://localhost:3000/"));