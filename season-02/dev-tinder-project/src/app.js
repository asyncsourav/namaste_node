
// ------------------------------------ importing required modules ------------------------------------ //

const express = require("express");
const { connectDB } = require("./config/database");
const { userAuth } = require("./middlewares/auth");
const { User } = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const requestsRouter = require("./routes/requestsRouter").requestsRouter;
const authRouter = require("./routes/authRouter").authRouter;
const profileRouter = require("./routes/profileRouter").profileRouter;




// ------------------------------------ creating express server and middlewares ------------------------------------ //

const app = express();
const port = 5000;

// Authorization of the user as admin or not
app.use("/user", userAuth);
app.use(express.json()); // middleware to parse JSON request body
app.use(cookieParser()); // middleware to parse cookies




// ------------------------------------ routing the server (request handlers) ------------------------------------ //

app.use("/auth", authRouter);
app.use("/profile", profileRouter);
app.use("/request", requestsRouter);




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
