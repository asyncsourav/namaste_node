
// Importing the required modules
const express = require('express');
const { userAuth } = require('../middlewares/auth');
const { User } = require('../models/user');
const { ConnectionRequest } = require('../models/connectionRequest');


// Creating router instance
const requestsRouter = express.Router();


// send connection request (interested and ignored) - POST /request/send/:status/:toUserId
requestsRouter.post("/send/:status/:toUserId", userAuth, async (req, res, next) => {
    const fromUserId = req.user._id;
    const toUserId = req.params.toUserId;
    const status = req.params.status;

    // validating status
    const allowedStatuses = ["interested", "ignored"];
    if (!allowedStatuses.includes(status)) {
        res.status(400);
        res.json({ message: "Status must be either interested or ignored." });
        return;
    }
    // checking if toUserId exists
    const toUser = await User.findById(toUserId);
    if (!toUser) {
        res.status(404);
        res.json({ message: "The user you are trying to connect to does not exist." });
        return;
    }
    // preventing users from sending requests to themselves
    if (fromUserId.toString() === toUserId.toString()) {
        res.status(400);
        res.json({ message: "You cannot send a connection request to yourself." });
        return;
    }
    // checking if a request already exists between the two users
    const existingRequest = await ConnectionRequest.findOne({ fromUserId, toUserId });
    if (existingRequest) {
        res.status(400);
        res.json({ message: "A connection request already exists between you and this user." });
        return;
    }
    // creating connection request
    try {
        const newRequest = new ConnectionRequest({ fromUserId, toUserId, status });
        await newRequest.save();
        res.status(201);
        res.json({ message: "Connection request sent successfully", request: newRequest });
        console.log(`Connection request from user ${req.user.firstName} to user ${toUser.firstName} with status ${status} created successfully...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error sending connection request" });
    }
});


// Exporting the router
module.exports = { requestsRouter };

