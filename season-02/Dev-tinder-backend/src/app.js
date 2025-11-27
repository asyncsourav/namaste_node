
// importing the required modules 
const express = require("express");



// creating a server 
const app = express();
const port = 5000;



// routing the server (request handlers)
app.get("/home", (req, res) => {
    res.status(200);
    res.send(`Hello from the server side....`);
});

app.use("/test", (req, res) => {
    res.status(200);
    res.send("Hello from the server test side...");
});

app.use("/hello", (req, res) => {
    res.status(200);
    res.send("Hello what are you doing???");
});



// starting the server
app.listen(port, () => {
    console.log(`Server started at port ${port}....`)
});
