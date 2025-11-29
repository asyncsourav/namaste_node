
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
    // allowed fields check
    const ALLOWED_FIELDS = [ "firstName", "lastName", "emailID", "password", "age", "gender", "photoUrl", "about", "skills" ];
    const isValidOperation = Object.keys(req.body).every((field) =>
        ALLOWED_FIELDS.includes(field)
    );
    if (!isValidOperation) {
        res.status(400);
        res.json({ message: "Invalid fields in request body!" });
        return;
    }
    // check if the skills array contains more than 1 skill and less than 5 skills
    if (req.body.skills) {
        if (!Array.isArray(req.body.skills) || req.body.skills.length < 1 || req.body.skills.length > 5) {
            res.status(400);
            res.json({ message: "Skills must be an array with 1 to 5 skills." });
            return;
        }
    }
    // creating a new instance of User model
    const user = new User({
        firstName: req.body.firstName || "", 
        lastName: req.body.lastName || "",
        emailID: req.body.emailID || "",
        password: req.body.password || "",
        age: req.body.age || 0,
        gender: req.body.gender || "",
        photoUrl: req.body.photoUrl || "",
        about: req.body.about || "",
        skills: req.body.skills || [],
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

// update user by ID
app.patch ("/user/:userId", async (req, res, next) => {
    const userId = req.params?.userId;
    const updateData = req.body;

    // allowed updates check
    const ALLOWED_UPDATES = [ "photoUrl", "about", "skills", "gender", "age" ];
    const isUpdateAllowed = Object.keys(updateData).every((update) =>
        ALLOWED_UPDATES.includes(update)
    );
    if (!isUpdateAllowed) {
        res.status(400);
        res.json({ message: "Invalid updates! Only photoUrl, about, skills, gender, age can be updated." });
        return;
    }
    // check if the skills array contains more than 1 skill and less than 5 skills
    if (updateData.skills) {
        if (!Array.isArray(updateData.skills) || updateData.skills.length < 1 || updateData.skills.length > 5) {
            res.status(400);
            res.json({ message: "Skills must be an array with 1 to 5 skills." });
            return;
        }
    }
    // updating the user
    try {
        await User.updateOne({ _id: userId }, updateData, { runValidators: true });;
        res.status(200);
        res.json({ message: "User updated successfully", updateData });
        console.log(`User with ID ${userId} updated successfully...`);
    } catch (error) {
        res.status(400);
        res.json({ message: "Error updating user"+ error.message });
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
