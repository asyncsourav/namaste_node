
// importing the required modules 
const express = require("express");
const { connectDB } = require("./config/database");
const { adminAuth } = require("./middlewares/auth");
const { userAuth } = require("./middlewares/auth");



// creating a server 
const app = express();
const port = 5000;



// Authorization of the user as admin or not
app.use("/admin", adminAuth);
app.use("/user", userAuth)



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



// starting the server when database is connected
connectDB()
    .then(() => {
        console.log("Database connection established...");
        app.listen(port, () => {
            console.log(`Server started at port ${port}....`);
        });
    })
    .catch((err) => {
        console.error("Database cannot be connected...!!");
    });

