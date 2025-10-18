const listing = require("../models/listing");
const Review = require("../models/review");
const ExpressError = require("../utils/ExpressError");

// Create a new review
module.exports.createReview = async (req, res) => {
    const { id } = req.params;
    const foundListing = await listing.findById(id);
    if (!foundListing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    const review = new Review(req.body.review);
    review.author = req.user._id;

    foundListing.review.push(review);
    await review.save();
    await foundListing.save();

    req.flash("success", "Review added");
    res.redirect(`/listings/${id}`);
};

// Delete a review
module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;
    await listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted");
    res.redirect(`/listings/${id}`);
};
