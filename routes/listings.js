const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const validateListing = require("../utils/validateListing");
const { isLoggedIn, IsOwner } = require("../utils/isLoggedIn");
const listings = require("../controllers/listings");
const multer = require("multer");
const { storage } = require("../cloudConfig"); // Cloudinary storage
const upload = multer({ storage });



router.route("/")
.get(wrapAsync(listings.index))
.post(isLoggedIn,validateListing, upload.single("listing[image][url]"),
wrapAsync(listings.createListing));
  
router.get("/new", isLoggedIn, listings.renderNewForm);

router.route("/:id")
.get( wrapAsync(listings.showListing))
.put(isLoggedIn, IsOwner, validateListing,upload.single("listing[image][url]"), wrapAsync(listings.updateListing))
.delete(isLoggedIn, IsOwner, wrapAsync(listings.deleteListing));


// Edit form
router.get("/:id/edit", isLoggedIn, IsOwner, wrapAsync(listings.renderEditForm));


module.exports = router;
