
// Importing required modules
const express = require('express');
const { userAuth } = require('../middlewares/auth');


// Creating router instance 
const profileRouter = express.Router();


// get profile of logged in user - GET /profile/view
app.get("/profile", userAuth, async (req, res, next) => {
    try {
        const user = req.user; // fetched from userAuth middleware
        res.status(200);
        res.json({ message: "User profile fetched successfully", user });
        console.log(`Profile of user ${user.firstName} ${user.lastName} fetched successfully...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching user profile" });
    }
});




// Exporting the router
module.exports = { 
    profileRouter 
};