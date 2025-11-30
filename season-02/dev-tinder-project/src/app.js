
// ------------------------------------ importing required modules ------------------------------------ //

const express = require("express");
const { connectDB } = require("./config/database");
const { userAuth } = require("./middlewares/auth");
const { User } = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");




// ------------------------------------ creating express server and middlewares ------------------------------------ //

const app = express();
const port = 5000;

// Authorization of the user as admin or not
app.use("/user", userAuth);
app.use(express.json()); // middleware to parse JSON request body
app.use(cookieParser()); // middleware to parse cookies




// ------------------------------------ routing the server (request handlers) ------------------------------------ //

// Signup API - POST /signup - to create a new user


// update user by ID


// Get user by emailID  
app.get("/user", async (req, res, next) => {
    const emailID = req.body.emailID;
    try {
        const user = await User.find({ emailID: emailID });
        if (user.length > 0) {
            res.status(200);
            res.json({ message: "User fetched successfully", user });
            console.log(`User(s) with emailID ${emailID} fetched successfully...`);
        } else {
            res.status(404);
            res.json({ message: "User not found"  });
            console.log(`User with emailID ${emailID} not found...`);
        }
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching user", error });
    }
});

// login user by emailID and password


// get profile of logged in user


// delete user by ID
app.delete("/user", async (req, res, next) => {
    const userId = req.body.userId;
    try {
        const result = await User.deleteOne({ _id: userId });
        if (result.deletedCount === 1) {
            res.status(200);
            res.json({ message: "User deleted successfully" });
            console.log(`User with ID ${userId} deleted successfully...`);
        } else {
            res.status(404);
            res.json({ message: "User not found" });
            console.log(`User with ID ${userId} not found...`);
        }
    } catch (error) {
        res.status(400);
        res.json({ message: "Error fetching user", error });
    }
});

// Feed API - GET /feed - to get the list of all users from the database
app.get("/feed", async (req, res, next) => {
    try {
        const users = await User.find({});
        if (users.length > 0) {
            res.status(200);
            res.json({ message: "User feed fetched successfully", users });
            console.log("User feed fetched successfully...");
        } else {
            res.status(404);
            res.json({ message: "No users found in the feed" });
            console.log("No users found in the feed...");
        }
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching user feed", error });
    }
});




// ------------------------------------ starting the server when database is connected ------------------------------------ //
connectDB()
    .then(() => {
        console.log("Database connection established...");
        app.listen(port, () => {
            console.log(`Server started at port ${port}....`);
        });
    })
    .catch((err) => {
        console.error({ message: "Error connecting to the database", error: err });
    });
