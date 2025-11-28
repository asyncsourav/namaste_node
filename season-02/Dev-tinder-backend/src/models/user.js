
const mongoose = require("mongoose");


// we first create a user Schema that what would be inside the user part 
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
    }, 
    lastName: {
        type: String,
    },
    emailID: {
        type: String,
    },
    password: {
        type: String,
    },
    age: {
        type: Number,
    },
    gender: {
        type: String,
    }
});

// creating user models 
const User = mongoose.model("User", userSchema);

// exporting the model 
module.exports = {
    User,
}