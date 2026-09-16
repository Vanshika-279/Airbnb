// const mongoose=require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

// main().then(()=>{
//     console.log("Connected to DB");
// }).catch(err =>{
//     console.log(err);
// });

// async function main(){
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async()=>{
//     await Listing.deleteMany({});
//     initData.data=initData.data.map((obj)=>({
//         ...obj,
//         owner:"6aa30235405d8f447adb484e",
//     }));
//     await Listing.insertMany(initData.data);
//     console.log("Database initialized with sample data");
// };

// initDB();
// require("dotenv").config();

// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// const geocodingClient = mbxGeocoding({
//     accessToken: process.env.MAP_TOKEN
// });

// main()
//     .then(() => {
//         console.log("Connected to DB");
//     })
//     .catch(err => {
//         console.log(err);
//     });

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async () => {

//     await Listing.deleteMany({});

//     const listingsWithGeometry = [];

//     for (let obj of initData.data) {

//         const response = await geocodingClient.forwardGeocode({
//             query: `${obj.location}, ${obj.country}`,
//             limit: 1
//         }).send();

//         if (
//             response.body.features.length === 0 ||
//             !response.body.features[0].geometry
//         ) {
//             console.log("Could not find location:", obj.location);
//             continue;
//         }

//         const listing = {
//             ...obj,
//             owner: "6aa30235405d8f447adb484e",
//             geometry: response.body.features[0].geometry
//         };

//         listingsWithGeometry.push(listing);

//         console.log(
//             obj.location,
//             "->",
//             response.body.features[0].geometry.coordinates
//         );
//     }

//     await Listing.insertMany(listingsWithGeometry);

//     console.log(
//         `Database initialized with ${listingsWithGeometry.length} listings`
//     );

//     await mongoose.connection.close();
// };

// initDB();

// require("dotenv").config();

// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// const geocodingClient = mbxGeocoding({
//     accessToken: process.env.MAP_TOKEN
// });

// main()
//     .then(() => {
//         console.log("Connected to DB");
//         initDB();
//     })
//     .catch(err => {
//         console.log(err);
//     });

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async () => {

//     let addedCount = 0;
//     let skippedCount = 0;

//     for (let obj of initData.data) {

//         // Check if this listing already exists
//         const existingListing = await Listing.findOne({
//             title: obj.title
//         });

//         // If it exists, skip it
//         if (existingListing) {
//             console.log("Already exists:", obj.title);
//             skippedCount++;
//             continue;
//         }

//         // Get coordinates from Mapbox
//         const response = await geocodingClient.forwardGeocode({
//             query: `${obj.location}, ${obj.country}`,
//             limit: 1
//         }).send();

//         if (
//             response.body.features.length === 0 ||
//             !response.body.features[0].geometry
//         ) {
//             console.log("Could not find location:", obj.location);
//             continue;
//         }

//         // Create the new listing
//         const listing = {
//             ...obj,
//             owner: "6aa30235405d8f447adb484e",
//             geometry: response.body.features[0].geometry
//         };

//         await Listing.create(listing);

//         console.log(
//             "Added:",
//             obj.title,
//             "->",
//             response.body.features[0].geometry.coordinates
//         );

//         addedCount++;
//     }

//     console.log(`Added ${addedCount} new listings`);
//     console.log(`Skipped ${skippedCount} existing listings`);

//     await mongoose.connection.close();
// };

require("dotenv").config();

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN
});

main()
    .then(() => {
        console.log("Connected to DB");
        initDB();
    })
    .catch(err => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {

    let addedCount = 0;
    let skippedCount = 0;

    for (let obj of initData.data) {

        // Check if this listing already exists
        const existingListing = await Listing.findOne({
            title: obj.title
        });

        // If it exists, skip it
        if (existingListing) {
            console.log("Already exists:", obj.title);
            skippedCount++;
            continue;
        }

        // Get coordinates from Mapbox
        const response = await geocodingClient.forwardGeocode({
            query: `${obj.location}, ${obj.country}`,
            limit: 1
        }).send();

        if (
            response.body.features.length === 0 ||
            !response.body.features[0].geometry
        ) {
            console.log("Could not find location:", obj.location);
            continue;
        }

        // Create the new listing
        const listing = {
            ...obj,
            owner: "6aa30235405d8f447adb484e",
            geometry: response.body.features[0].geometry
        };

        await Listing.create(listing);

        console.log(
            "Added:",
            obj.title,
            "->",
            response.body.features[0].geometry.coordinates
        );

        addedCount++;
    }

    console.log(`Added ${addedCount} new listings`);
    console.log(`Skipped ${skippedCount} existing listings`);

    await mongoose.connection.close();
};