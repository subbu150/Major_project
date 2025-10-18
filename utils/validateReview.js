const { reviewSchema } = require('./validationSchema');
const ExpressError = require('./ExpressError');

module.exports = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        throw new ExpressError(400, msg); // passes error to your error handler
    } else {
        next(); // data is valid
    }
};