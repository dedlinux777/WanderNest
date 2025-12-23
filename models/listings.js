const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const default_image = "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1170&auto=format&fit=crop";

const listingSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  image: {
    type: String,
    default:default_image,
    set: (v) => v === "" ? default_image : v
  },
  price: Number,
  location: String,
  country: String
});

// CREATE MODEL
const Listing = mongoose.model("Listing", listingSchema);

// EXPORT MODEL
module.exports = Listing;
