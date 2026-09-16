const express= require("express");
const router=express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}= require("../middleware.js");
const listingController=require("../controllers/listings.js");
const multer  = require('multer')
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage });

router
    .get("/search", wrapAsync(listingController.searchListings));

router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
    isLoggedIn,
    upload.single("listing[image][url]"),
    wrapAsync(listingController.createListing)
);
//New Route
router.get("/new",isLoggedIn,listingController.renderNewForm);

router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn,isOwner, validateListing, upload.single("listing[image][url]"),wrapAsync(listingController.updateListing))
    .delete(isLoggedIn,isOwner, wrapAsync(listingController.destroyListing));


//Edit Route
router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));
 

//Index Route
//router.get("/",wrapAsync(listingController.index));

//place listings/new above listings/:id bec it will treat it as id

//Show Route
//router.get("/:id", wrapAsync(listingController.showListing));

//Create Route
//router.post("/",isLoggedIn, validateListing,wrapAsync(listingController.createListing));

// app.get("/testListing",async(req,res)=>{
//     let sampleListing=new Listing({
//         title:"My New Villa",
//         description:"By the beach",
//         price:1200,
//         location:"Calangute,Goa",
//         country:"India"
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// });

//Update Route
//router.put("/:id",isLoggedIn,isOwner, validateListing,wrapAsync(listingController.updateListing));

//Delete Route
//router.delete("/:id", isLoggedIn,isOwner, wrapAsync(listingController.destroyListing));

module.exports=router;