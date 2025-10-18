const mongoose = require("mongoose");
const {data} = require("./data.js"); // fixed path
const Listing = require("../models/listing.js"); // adjust path if needed

const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";

async function main() {
    await mongoose.connect(mongo_url);
}
main()
    .then(() => console.log("Database is Initialized"))
    .catch((err) => console.log(err));

const initDB = async () => {
    await Listing.deleteMany({});
    const dataItem = data.map(obj => ({
        ...obj,
        owner: "68efd82a0cb89287b31856c4" // ideally as ObjectId
    }));
    await Listing.insertMany(dataItem); 
    console.log("The Database is Initialized with Data");
}


initDB();
