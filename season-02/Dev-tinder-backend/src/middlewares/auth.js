
// checking auth for admin 
const adminAuth = (req, res, next) => {
    console.log("Admin auth is getting checked....");
    const token = "xyznwcue7q4c";
    const isAuthorized = (token === "xyz");

    if (!isAuthorized) {
        res.status(401).send("unAuthorized requests from admin...");
        console.log("not an authenticated admin...");
    } else {
        console.log("Authentication successful...");
        next();
    }
}

// checking auth for user 
const userAuth = (req, res, next) => {
    console.log("user auth is getting checked....");
    const token = "xyz";
    const isAuthorized = (token === "xyz");

    if (!isAuthorized) {
        res.status(401).send("unAuthorized requests from user...");
        console.log("user not an authenticated user...");
    } else {
        console.log("Authentication successful...");
        next();
    }
}

module.exports = {
    adminAuth,
    userAuth,
}