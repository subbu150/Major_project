const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, IsReviewOwner } = require("../utils/isLoggedIn");
const validateReview = require("../utils/validateReview");

const reviews = require("../controllers/reviews");

// Create review
router.post("/", isLoggedIn, validateReview, wrapAsync(reviews.createReview));

// Delete review
router.delete("/:reviewId", isLoggedIn, IsReviewOwner, wrapAsync(reviews.deleteReview));

module.exports = router;
