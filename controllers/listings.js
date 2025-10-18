const listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");

// List all listings
module.exports.index = async (req, res) => {
    const allListings = await listing.find({});
    res.render("./listings/index", { listings: allListings });
};

// Render new listing form
module.exports.renderNewForm = (req, res) => {
    res.render("./listings/new");
};


module.exports.createListing = async (req, res) => {
    const { listing: listingData } = req.body; 
    if (!listingData) throw new ExpressError(400, "Invalid Listing Data");
    if (req.file) {
        listingData.image = {
            filename: req.file.filename, 
            url: req.file.path         
        };
    }
    listingData.owner = req.user._id;
    const newListing = new listing(listingData);
    await newListing.save();

    req.flash("success", "New listing created");
    res.redirect("/listings");
};

// Show a specific listing
module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listingData = await listing.findById(id)
        .populate({ path: "review", populate: { path: "author" } })
        .populate("owner");
    
    if (!listingData) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }
    res.render("./listings/show", { listing: listingData });
};

// Render edit form
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listingData = await listing.findById(id);
    if (!listingData) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }
    const OriginalUrl=listingData.image.url;
    OriginalUrl.replace("/upload","/upload/h_200/w_250");
    res.render("./listings/edit", { listing: listingData,OriginalUrl });
};

// Update a listing
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const listingData = req.body.listing || {}; 
    console.log(listingData);   
    if (req.file) {
        listingData.image = {
            filename: req.file.filename,
            url: req.file.path
        };
    }
    await listing.findByIdAndUpdate(id, listingData, { runValidators: true, new: true });
    req.flash("success", "Listing updated");
    res.redirect(`/listings/${id}`);
};



// Delete a listing
module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;
    await listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted");
    res.redirect("/listings");
};
