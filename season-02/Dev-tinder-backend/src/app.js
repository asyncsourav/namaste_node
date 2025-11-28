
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

// routing the server (request handlers)
app.post("/signup", async (req, res, next) => {
    // creating a new instance of User model
    const user = new User({
        firstName: "Sonam",
        lastName: "Kumari",
        emailID: "someonenotsospecial@gmil.com",
        age: 19,
        gender: "male",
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
