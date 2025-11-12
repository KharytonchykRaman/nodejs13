const express = require("express");
const apiRouter = require("router");

const app = express();

app.use("/api/", apiRouter);

app.use("/public/", express.static(path.join(__dirname, "public")));
app.use((req, res) => { res.status(404).json({ status: "error", message: `${req.url} not found`, }) })

app.listen(3000, () => console.log("http://localhost:3000/"));