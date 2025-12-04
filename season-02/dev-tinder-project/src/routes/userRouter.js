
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
            console.log(`No connection requests found for user ${req.user.firstName}...`);
            return;
        }
        // if no pending requests found
        const pendingRequests = requests.filter(request => request.status === "interested");
        if (pendingRequests.length === 0) {
            res.status(200);
            res.json({ message: "No pending connection requests found." });
            console.log(`No pending connection requests found for user ${req.user.firstName}...`);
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



// show all the connected users - GET /user/connections
userRouter.get("/connections", userAuth, async (req, res, next) => {
    const userId = req.user._id;
    try {
        const acceptedRequests = await ConnectionRequest.find({ 
            $or: [
                { fromUserId: userId, status: "accepted" },
                { toUserId: userId, status: "accepted" }
            ]
        }).populate("fromUserId toUserId", "firstName lastName age gender about skills photoUrl");
        // setting up the connections array
        const connections = acceptedRequests.map(request => {
            if (request.fromUserId._id.toString() === userId.toString()) {
                return request.toUserId;
            } else {
                return request.fromUserId;
            }
        });
        // check if no connections found
        if (connections.length === 0) {
            res.status(200);
            res.json({ message: "No connected users found." });
            console.log(`No connected users found for ${req.user.firstName}...`);
            return;
        }
        // sending response
        try {    
            res.status(200);
            res.json({ message: "Connected users fetched successfully", connections });
            console.log(`Connected users for ${req.user.firstName} fetched successfully...`);
        } catch (error) {
            res.status(500);
            res.json({ message: "Error fetching connected users", error: error.message });
            console.error(`Error fetching connected users for ${req.user.firstName}:`, error);
        }
    } catch (error) {
        res.status(500);
        res.json({ message: "Error fetching connected users", error: error.message });
        console.error(`Error fetching connected users for ${req.user.firstName}:`, error);
    }
});



// getting the feed of users excluding the logged in user and already connected users and users rejected or ignored - GET /user/feed
userRouter.get("/feed", userAuth, async (req, res, next) => {
    const userId = req.user._id;
    try {
        // getting the list of users already connected or rejected or ignored
        const excludedRequests = await ConnectionRequest.find({
            $or: [
                { fromUserId: userId },
                { toUserId: userId }
            ]
        });
        // setting up the excluded user ids set
        const excludedUserIds = excludedRequests.reduce((ids, request) => {
            ids.add(request.fromUserId.toString());
            ids.add(request.toUserId.toString());
            return ids;
        }, new Set());
        excludedUserIds.add(userId.toString()); // excluding the logged in user
        
        const feedUsers = await User.find({ _id: { $nin: Array.from(excludedUserIds) } }); // fetching the feed users
        // check if no users found for feed
        if (feedUsers.length === 0) {
            res.status(200);
            res.json({ message: "No users found for feed." });
            console.log(`No users found for feed for ${req.user.firstName}...`);
            return;
        }
        // sending only necessary fields in the feed
        const feedUsersFiltered = feedUsers.map(user => ({
            _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            age: user.age,
            gender: user.gender,
            about: user.about,
            skills: user.skills,
            photoUrl: user.photoUrl,
        }));
        try {
            res.status(200);
            res.json({ message: "User feed fetched successfully", feed: feedUsersFiltered });
            console.log(`User feed for ${req.user.firstName} fetched successfully...`);
        } catch (error) {
            res.status(500);
            res.json({ message: "Error fetching user feed", error: error.message });
            console.error(`Error fetching user feed for ${req.user.firstName}:`, error);
        }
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

