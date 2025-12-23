const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listings");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


// --- Middleware & Settings ---
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public"))); // Good practice for CSS/JS
app.engine('ejs', ejsMate);
app.set(express.static(path.join(__dirname, "/public")));



async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/airbnb_clone");
}
main()
  .then(() => console.log("Connection successful with MongoDB"))
  .catch((err) => console.log(err));

// --- ROUTES ---

// 1. Root Route
app.get("/", (req, res) => {
  res.redirect("/listings");
});

// 2. Index Route (Read All)
app.get("/listings", async (req, res) => {
  const listData = await Listing.find({});
  res.render("listings/index", { listings: listData });
});

// 3. New Route (MUST BE ABOVE :id)
// This prevents Express from thinking "new" is an ID
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// 4. Create Route (POST)
app.post("/listings", async (req, res) => {
  try {
    await Listing.create(req.body.listing);
    res.redirect("/listings");
  } catch (err) {
    console.log(err);
    res.send("Error creating listing");
  }
});

// 5. Show Route (Read One)
app.get("/listings/:id", async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show", { listing });
});

// 6. Edit Route (Display Form)
app.get("/listings/:id/edit", async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit", { listing: listing });
});

// 7. Update Route (PUT)
app.put("/listings/:id", async (req, res) => {
  const { id } = req.params;
  // Using spread operator (...) to update all fields inside listing object
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect(`/listings/${id}`);
});

// 8. Delete Route
app.delete("/listings/:id", async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
