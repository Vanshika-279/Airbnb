const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const categories = {
    "Cozy Beachfront Cottage": "Beaches",
    "Modern Loft in Downtown": "Iconic Cities",
    "Mountain Retreat": "Mountains",
    "Historic Villa in Tuscany": "Castles",
    "Secluded Treehouse Getaway": "Camping",
    "Beachfront Paradise": "Beaches",
    "Rustic Cabin by the Lake": "Camping",
    "Luxury Penthouse with City Views": "Iconic Cities",
    "Ski-In/Ski-Out Chalet": "Igloo",
    "Safari Lodge in the Serengeti": "Camping",
    "Historic Canal House": "Iconic Cities",
    "Private Island Retreat": "Beaches",
    "Charming Cottage in the Cotswolds": "Farms",
    "Historic Brownstone in Boston": "Iconic Cities",
    "Beachfront Bungalow in Bali": "Beaches",
    "Mountain View Cabin in Banff": "Mountains",
    "Art Deco Apartment in Miami": "Iconic Cities",
    "Tropical Villa in Phuket": "Beaches",
    "Historic Castle in Scotland": "Castles",
    "Desert Oasis in Dubai": "Camping",
    "Rustic Log Cabin in Montana": "Camping",
    "Beachfront Villa in Greece": "Beaches",
    "Eco-Friendly Treehouse Retreat": "Camping",
    "Historic Cottage in Charleston": "Iconic Cities",
    "Modern Apartment in Tokyo": "Iconic Cities",
    "Lakefront Cabin in New Hampshire": "Camping",
    "Luxury Villa in the Maldives": "Beaches",
    "Ski Chalet in Aspen": "Mountains",
    "Secluded Beach House in Costa Rica": "Beaches",
    "Glass House in the Mountains": "Mountains",
    "Heritage Haveli in Jaipur": "Castles",
    "Luxury Apartment in Singapore": "Iconic Cities",
    "Cozy Chalet in Zermatt": "Mountains",
    "Cliffside Villa in Santorini": "Beaches",
    "Forest Cabin in Vancouver": "Mountains"
};

async function main() {
    await mongoose.connect(MONGO_URL);

    console.log("Connected to database");

    for (let title in categories) {

        await Listing.updateOne(
            { title: title },
            { $set: { category: categories[title] } }
        );

        console.log("Updated:", title, "->", categories[title]);
    }

    await mongoose.connection.close();

    console.log("All categories updated!");
}

main().catch(err => {
    console.log(err);
});