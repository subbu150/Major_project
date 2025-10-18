const User = require("../models/User");
const passport = require("passport");

// Render signup form
module.exports.renderSignup = (req, res) => {
    res.render("Users/signup");
};

// Signup new user
module.exports.signup = async (req, res, next) => {
    const { username, password, email } = req.body;

    try {
        const newUser = new User({ username, email });
        const registeredUser = await User.register(newUser, password);

        req.logIn(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome! Your account has been created successfully.");
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

// Render login form
module.exports.renderLogin = (req, res) => {
    res.render("Users/login");
};

// Login user
module.exports.login = (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) return next(err);
        if (!user) {
            req.flash("error", "Invalid username or password");
            return res.redirect("/login");
        }
        req.logIn(user, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome back!");
            const redirectUrl = res.locals.redirectUrl || "/listings";
            console.log("Redirected Url:"+ redirectUrl);
            res.redirect(redirectUrl);
        });
    })(req, res, next);
};

// Logout user
module.exports.logout = (req, res, next) => {
    req.logout(function(err) {
        if (err) return next(err);
        req.flash("success", "Successfully logged out");
        res.redirect("/listings");
    });
};

// Example: home page (if you want it here)
module.exports.home = (req, res) => {
    res.redirect("\listings")
};
