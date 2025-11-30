
// Importing the required modules
const express = require('express');
const { userAuth } = require('../middlewares/auth');
const { User } = require('../models/user');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');


// Creating router instance
const requestsRouter = express.Router();




// Interested route - POST /request/send/interested/:userId
requestsRouter.post("/send/interested/:userId", userAuth, async (req, res, next) => {
    const fromUserId = req.user._id;
    const toUserId = req.params.userId;
    try {
        // Here, you would typically save the interest request to the database
        res.status(200);
        res.json({ message: `Interest request sent from user ${fromUserId} to user ${toUserId}` });
        console.log(`Interest request sent from user ${fromUserId} to user ${toUserId}...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error sending interest request", error });
    }
});





// rejected route - POST /request/send/rejected/:userId
requestsRouter.post("/send/rejected/:userId", userAuth, async (req, res, next) => {
    const fromUserId = req.user._id;
    const toUserId = req.params.userId;
    try {
        // Here, you would typically save the rejection request to the database
        res.status(200);
        res.json({ message: `Rejection request sent from user ${fromUserId} to user ${toUserId}` });
        console.log(`Rejection request sent from user ${fromUserId} to user ${toUserId}...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error sending rejection request", error });
    }
});





// Exporting the router
module.exports = { requestsRouter };