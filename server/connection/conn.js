const mongoose = require("mongoose");

const conn = async () => {
    try {
        await mongoose.connect(`${process.env.Mongo_URI}`)
        console.log("MongoDB connected successfully");
    } catch (error) {
        // console.log(error);
        console.log("Not connected");
    }
}

conn();