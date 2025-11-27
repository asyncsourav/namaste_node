
// importing the required modules 
const express = require("express");



// creating a server 
const app = express();
const port = 5000;



// Authorization of the user as admin or not
app.use("/admin", (req, res, next) => {
    console.log("Admin auth is getting checked....");
    const token = "xyznwcue7q4c";
    const isAuthorized = (token === "xyz");

    if (!isAuthorized) {
        res.status(401).send("unAuthorized requests from user...");
        console.log("user not an authenticated admin...");
    } else {
        console.log("Authentication successful...");
        next();
    }
});



// routing the server (request handlers)
app.get("/admin/getalldata", (req, res, next) => {
    res.status(200).send("all data sent successfully...");
});

app.get("/admin/deletealluser", (req, res, next) => {
    res.status(200).send("Deleted all users successfully....");
});

app.get("/user/:id", (req, res) => {
    if (req.params.id == 1) {
        res.status(200);
        res.send({
            name: "Sourav Kumar",
            Branch: "CSE",
        });
    }
});



// starting the server
app.listen(port, () => {
    console.log(`Server started at port ${port}....`)
});
