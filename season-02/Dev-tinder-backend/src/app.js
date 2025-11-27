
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


app.get("/user/:id", (req, res) => {
    if (req.params.id == 1) {
        res.status(200);
        res.send({
            name: "Sourav Kumar",
            Branch: "CSE",
        });
    }
});



// starting the server
app.listen(port, () => {
    console.log(`Server started at port ${port}....`)
});
