
// importing required modules
const express = require('express');
const { userAuth } = require('../middlewares/auth');
const { User } = require('../models/user');
const { ConnectionRequest } = require('../models/connectionRequest');

// creating router instance
const userRouter = express.Router();


// show all connection requests received by the user - GET /user/requests
userRouter.get("/requests", userAuth, async (req, res, next) => {
    const userId = req.user._id;
    try {
        const requests = await ConnectionRequest.find({ toUserId: userId }).populate( "fromUserId",  "firstName lastName age gender about skills photoUrl" );
        // check if no requests found
        if (requests.length === 0) {
            res.status(200);
            res.json({ message: "No connection requests found." });
            return;
        }
        // if no pending requests found
        const pendingRequests = requests.filter(request => request.status === "interested");
        if (pendingRequests.length === 0) {
            res.status(200);
            res.json({ message: "No pending connection requests found." });
            return;
        }
        try {
            res.status(200);
            res.json({ message: "Connection requests fetched successfully", requests: pendingRequests });
            console.log(`Connection requests for user ${req.user.firstName} fetched successfully...`);
        } catch (error) {
            res.status(500);
            res.json({ message: "Error fetching connection requests", error: error.message });
            console.error(`Error fetching connection requests for user ${req.user.firstName}:`, error);
        }
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching connection requests", error: error.message });
        console.error(`Error fetching connection requests for user ${req.user.firstName}:`, error);
    }
});



// getting the feed of users excluding the logged in user - GET /user/feed
userRouter.get("/feed", userAuth, async (req, res, next) => {
    const userId = req.user._id;
    try {
        const users = await User.find({ _id: { $ne: userId } });
        res.status(200);
        res.json({ 
            message: "User feed fetched successfully",
            users: users.map(user => ({
                _id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                age: user.age,
                about: user.about,
                skills: user.skills,
                photoUrl: user.photoUrl,
            })),
        });
        console.log(`User feed for ${req.user.firstName} fetched successfully...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching user feed", error: error.message });
        console.error(`Error fetching user feed for ${req.user.firstName}:`, error);
    }
});


// exporting the router
module.exports = {
    userRouter
};