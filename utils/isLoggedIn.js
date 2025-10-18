const Listing=require("../models/listing");
const Review=require("../models/review");
module.exports.isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  req.session.redirectUrl = req.originalUrl;
  req.flash("error", "Please login first");
  res.redirect("/login");
};

module.exports.savedUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;  
    console.log("RedirectPath:"+res.locals.redirectUrl);
  }
  next();  
};

module.exports.IsOwner=async (req,res,next)=>{
    let {id}=req.params;
    const user=await Listing.findById(id);
    console.log("MiddleWare is Calling");
    if(!((user.owner._id).equals(res.locals.current_user._id)))
    { 
      req.flash("error","you are Not the Owner of this");
      return res.redirect(`/listings/${id}`);
    }
    next();;
}


module.exports.IsReviewOwner = async (req, res, next) => {
  const { id,reviewId } = req.params;
  const review = await Review.findById(reviewId);

  if (!review) {
    req.flash("error", "Review not found");
    return res.redirect(`/listings/${id}`);
  }

  if (!review.author.equals(req.user._id)) {
    req.flash("error", "You are not the author of this review");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

