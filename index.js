const express = require("express");
const app = express();
const path = require("path");
const userModel = require("./models/user")

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");


app.get("/", function (req, res) {
    res.render("indexx");
})



app.get("/read", async function (req, res) {
    let users = await userModel.find();
    res.render("read", { users });
})

app.post("/create", async function (req, res) {
    let { name, email, image } = req.body;
    let createdUser = await userModel.create({
        name,
        email,
        image
    })
    res.send(createdUser)
})

app.listen(3000, function () {
    console.log("Server on")
})