
// importing required modules
const express = require("express");
const { connectDB } = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");


// importing routers
const requestsRouter = require("./routes/requestsRouter").requestsRouter;
const authRouter = require("./routes/authRouter").authRouter;
const profileRouter = require("./routes/profileRouter").profileRouter;
const userRouter = require("./routes/userRouter").userRouter;


// creating express app instance
const app = express();
const port = 5000;

app.use(express.json()); // middleware to parse JSON request body
app.use(cookieParser()); // middleware to parse cookies
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000", "http://localhost:5174"], // Allow requests from frontend
    credentials: true // Allow cookies to be sent
})); // middleware to handle CORS


// defining routes
app.use("/auth", authRouter);
app.use("/profile", profileRouter);
app.use("/request", requestsRouter);
app.use("/user", userRouter);


// starting the server and connecting to the database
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

// exporting the app for testing purposes
module.exports = {app};


// -------------------------------------------- End of src/app.js -------------------------------------------- //