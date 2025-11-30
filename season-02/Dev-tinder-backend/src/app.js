
// ------------------------------------ importing required modules ------------------------------------ //

const express = require("express");
const { connectDB } = require("./config/database");
const { adminAuth } = require("./middlewares/auth");
const { userAuth } = require("./middlewares/auth");
const { User } = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

// ------------------------------------ creating express server and middlewares ------------------------------------ //

// creating a server
const app = express();
const port = 5000;

// Authorization of the user as admin or not
app.use("/admin", adminAuth);
app.use("/user", userAuth);
app.use(express.json()); // middleware to parse JSON request body
app.use(cookieParser()); // middleware to parse cookies




// ------------------------------------ routing the server (request handlers) ------------------------------------ //

// Signup API - POST /signup - to create a new user
app.post("/signup", async (req, res, next) => {

    // validating the signup data
    if (!validateSignupData(req, res)) {
        return;
    }
    // encryt the password before saving to the database
    const { password } = req.body;
    const passwordhash = await bcrypt.hash(password, 10);
    req.body.password = passwordhash;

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

// update user by ID
app.patch ("/user/:userId", async (req, res, next) => {
    const userId = req.params?.userId;
    const updateData = req.body;

    // encryt the password before saving to the database
    const { password } = req.body;
    const passwordhash = await bcrypt.hash(password, 10);
    req.body.password = passwordhash;

    // allowed updates check
    const ALLOWED_UPDATES = [ "photoUrl", "about", "skills", "gender", "age", "password" ];
    const isUpdateAllowed = Object.keys(updateData).every((update) =>
        ALLOWED_UPDATES.includes(update)
    );
    if (!isUpdateAllowed) {
        res.status(400);
        res.json({ message: "Invalid updates! Only photoUrl, about, skills, gender, age can be updated." });
        return;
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
app.post("/login", async (req, res, next) => {
    const { emailID, password } = req.body;
    try {
        const user = await User.findOne({ emailID: emailID });
        if (!user) {
            res.status(404);
            res.json({ message: "User not found" });
            console.log(`User with emailID ${emailID} not found...`);
            return;
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            res.status(401);
            res.json({ message: "Invalid password" });
            console.log(`Invalid password for user with emailID ${emailID}...`);
            return;
        }
        // create a JWT token for the user
        const token = jwt.sign({ userId: user._id, emailID: user.emailID }, "your_jwt_secret_key", { expiresIn: "1h" });
        console.log("Generated JWT Token:", token);
  
        res // setting the token in cookie
        .cookie("token", token)
        .status(200)
        .json({ message: "User logged in successfully", user }); 
        console.log(`User with emailID ${emailID} logged in successfully...`);
    } 
    catch (error) {
        res.status(500);
        res.json({ message: "Error logging in user", error });
    }
});

// get profile of logged in user
app.get("/profile", async (req, res, next) => {
    const cookies = req.cookies;
    const token = cookies.token;
    try { // verify the token
        const decoded = jwt.verify(token, "your_jwt_secret_key");
        const userId = decoded.userId;
        try {
            const user = await User.findById(userId); // find the user by ID
            res.status(200);
            res.json({ message: `User profile of ${user.firstName} ${user.lastName} fetched successfully `, user });
            console.log(`User profile for user ${user.firstName} ${user.lastName} fetched successfully...`);
            console.log(`Your token is ${token}`);
        } 
        catch (error) { // if user not found with the ID
            res.status(500);
            res.json({ message: `No such user found with userId ${userId}`, error });
        }
    }
    catch (error) { // if token is invalid or expired
        res.status(401);
        res.json({ message: "Unauthorized access"});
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
