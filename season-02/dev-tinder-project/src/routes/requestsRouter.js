
// Importing the required modules
const express = require('express');
const { userAuth } = require('../middlewares/auth');
const { User } = require('../models/user');
const { ConnectionRequest } = require('../models/connectionRequest');


// Creating router instance
const requestsRouter = express.Router();


// 


// accepted requests routes - POST /request/review/accepted/:requestId
requestsRouter.post("/review/accepted/:requestId", userAuth, async (req, res, next) => {
    const requestId = req.params.requestId;
    try {
        // Here, you would typically update the request status in the database
        res.status(200);
        res.json({ message: `Request ${requestId} accepted` });
        console.log(`Request ${requestId} accepted...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error accepting request", error });
    }
});


// rejected requests routes - POST /request/review/rejected/:requestId
requestsRouter.post("/review/rejected/:requestId", userAuth, async (req, res, next) => {
    const requestId = req.params.requestId;
    try {
        // Here, you would typically update the request status in the database
        res.status(200);
        res.json({ message: `Request ${requestId} rejected` });
        console.log(`Request ${requestId} rejected...`);
    } catch (error) {
        res.status(500);
        res.json({ message: "Error rejecting request", error });
    }
});


// Exporting the router
module.exports = { requestsRouter };

