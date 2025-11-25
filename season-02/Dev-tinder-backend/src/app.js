
// importing the required modules 
const express = require("express");


// creating a server 
const app = express();
const port = 5000;


// routing the server
app.use("/", (req, res) => {
    res.status(200);
    res.send(`Hello from the server side....`);
});


// starting the server
app.listen(port, ()=> {
    console.log(`Server started at port ${port}....`)
});
