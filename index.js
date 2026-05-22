const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/:username", (req, res) => {
  let {username}= req.params;
  const instadata= require("./data.json");
  const data=instadata[username];
  res.render("insta.ejs", {data});

});

app.listen(port, () => {
    console.log("App listening on port 3000");
});