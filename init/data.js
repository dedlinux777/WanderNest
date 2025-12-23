require("dotenv").config({ path: "../.env" });


const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("../models/listings");

// DATABASE CONNECTION
async function connectDB() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("MongoDB connected");
}

// UNSPLASH IMAGE FETCH
async function getUnsplashImage() {
  const response = await axios.get("https://api.unsplash.com/photos/random", {
    params: {
      query: "apartment",
      orientation: "landscape",
    },
    headers: {
      Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
    },
  });
  return response.data.urls.regular;
}

// SEED DATA
async function seedDB() {
  await Listing.deleteMany({});
  console.log("Old listings deleted");

  const sampleData = [
    {
      title: "Cozy Apartment in Marathahalli",
      description: "Near tech parks and metro",
      price: 7500,
      location: "Marathahalli, Bengaluru",
      country: "India",
    },
    {
      title: "Luxury Villa in Whitefield",
      description: "Spacious villa with garden",
      price: 15000,
      location: "Whitefield, Bengaluru",
      country: "India",
    },
    {
      title: "Budget Stay in Indiranagar",
      description: "Affordable and comfortable",
      price: 5000,
      location: "Indiranagar, Bengaluru",
      country: "India",
    },
    {
      title: "Budget Stay in Indiranagar",
      description: "Affordable and comfortable",
      price: 5000,
      location: "Indiranagar, Bengaluru",
      country: "India",
    },
    {
      title: "Modern Studio in Koramangala",
      description: "Fully furnished studio near cafes and startups",
      price: 9000,
      location: "Koramangala, Bengaluru",
      country: "India",
    },
    {
      title: "Shared PG in BTM Layout",
      description: "Ideal for students and working professionals",
      price: 4000,
      location: "BTM Layout, Bengaluru",
      country: "India",
    },
    {
      title: "Premium Apartment in HSR Layout",
      description: "Gated community with gym and security",
      price: 12000,
      location: "HSR Layout, Bengaluru",
      country: "India",
    },
    {
      title: "Independent House in Jayanagar",
      description: "Peaceful residential area with parking",
      price: 10000,
      location: "Jayanagar, Bengaluru",
      country: "India",
    },
    {
      title: "1BHK Flat in Yelahanka",
      description: "Well-ventilated flat near main road",
      price: 6500,
      location: "Yelahanka, Bengaluru",
      country: "India",
    },
    {
      title: "Luxury Penthouse in UB City",
      description: "High-end living with city skyline views",
      price: 30000,
      location: "UB City, Bengaluru",
      country: "India",
    },
    {
      title: "Affordable Room in Electronic City",
      description: "Close to IT parks and public transport",
      price: 5500,
      location: "Electronic City, Bengaluru",
      country: "India",
    },
    {
      title: "Family Apartment in Rajajinagar",
      description: "Spacious 2BHK near schools and markets",
      price: 11000,
      location: "Rajajinagar, Bengaluru",
      country: "India",
    },
    {
      title: "Compact Studio in Bellandur",
      description: "Perfect for single professionals",
      price: 7000,
      location: "Bellandur, Bengaluru",
      country: "India",
    },
    {
      title: "Villa Stay in Sarjapur Road",
      description: "Large villa with private parking",
      price: 18000,
      location: "Sarjapur Road, Bengaluru",
      country: "India",
    },
  ];

  for (let data of sampleData) {
    const imageUrl = await getUnsplashImage();
    data.image = imageUrl;

    await Listing.create(data);
    console.log(`Inserted: ${data.title}`);
  }

  console.log("Database seeded successfully");
}

// RUN SCRIPT
connectDB()
  .then(seedDB)
  .then(() => mongoose.connection.close());
