const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const Review=require("./review.js");

const listingSchema=new Schema({
    title:{
        type: String,
        required:true,
    },
    description:String,
    image:{
        url: String,
        filename: String,
    }, 
    price:Number,
    location:String,
    country:String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref:"User",
    },
    
    geometry:{
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    category: {
    type: String,
    enum: [
        "Trending",
        "Rooms",
        "Iconic Cities",
        "Mountains",
        "Beaches",
        "Castles",
        "Camping",
        "Farms",
        "Igloo",
        "Swimming Pools"
    ]
}
    // category:{
    //     type:String,
    //     enum:["Mountains","Forests"]
    // }
    
    

    // coordinates:{
    //     type:[Number],
    //     requires:true
    // } Mongoose GeoJSON is better than this 
});

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
})

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;

//we set a default link for image in case the user does not provide one. 
// This is done by setting a default value for the image field in the schema.
//v is original value user passed, if it is not provided, the default value will be used.