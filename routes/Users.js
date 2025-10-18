const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { savedUrl } = require("../utils/isLoggedIn");

const users = require("../controllers/users");

router.use(savedUrl);

// Home page
router.get("/", users.home);
router.route("/signup")
.get( users.renderSignup)
.post( wrapAsync(users.signup));

router.route("/login")
.get( users.renderLogin)
.post( users.login);


// Logout
router.get("/logout", users.logout);

module.exports = router;
