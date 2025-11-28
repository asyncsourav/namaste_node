
// importing the required modules
const express = require("express");
const { connectDB } = require("./config/database");
const { adminAuth } = require("./middlewares/auth");
const { userAuth } = require("./middlewares/auth");
const { User } = require("./models/user");

// creating a server
const app = express();
const port = 5000;

// Authorization of the user as admin or not
app.use("/admin", adminAuth);
app.use("/user", userAuth);
app.use(express.json()); // middleware to parse JSON request body

// routing the server (request handlers)
app.post("/signup", async (req, res, next) => {
    // creating a new instance of User model
    const user = new User({
        firstName: req.body.firstName || "", 
        lastName: req.body.lastName || "",
        emailID: req.body.emailID || "",
        password: req.body.password || "",
        age: req.body.age || 0,
        gender: req.body.gender || "",
    });
    // saving the user to the database
    try {
        await user.save();
        res.status(201);
        res.json({ message: "User signed up successfully", user });
        console.log(`User ${user.firstName} ${user.lastName} signed up successfully...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error signing up user", error });
    }
})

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
