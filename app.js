if(process.env.NODE_ENV!="production")
{
    require('dotenv').config();
}

// console.log(process.env.SECRET) ;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require('ejs-mate');
const path = require("path");
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash=require("connect-flash");
const passport=require("passport");
const localStrategy=require("passport-local");
const User=require("./models/User.js");
const url=process.env.ATLASDB_URL;
// Database connection
async function main() {
    await mongoose.connect(url);
}
main().then(() => console.log("Database is initialized")).catch(err => console.log(err));

const store=MongoStore.create({ 
    mongoUrl: url ,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24*3600
});
store.on("error",()=>{
    console.log("ERROR IN MONGO SESSION STORE",app);
})
const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        // expires is unnecessary if maxAge is set (recommended approach)
        maxage: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
        httpOnly: true
    }
}

// Routes
const listingRoutes = require("./routes/listings");
const reviewRoutes = require("./routes/reviews");
const userRoutes=require("./routes/Users.js");
const ExpressError = require("./utils/ExpressError");
//const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";


// View engine & middlewares
app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));


app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());//no need to login for evry page
passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());//Store The Info of The User in The Session
passport.deserializeUser(User.deserializeUser());//Un Store the info of user in session
app.use((req,res,next)=>{
    res.locals.error=req.flash("error");
    res.locals.sucess=req.flash("sucess");
    res.locals.current_user=req.user;
    console.log(res.locals.sucess);//pbkf2 Algo
    next();
});
// Routes
app.use("/",userRoutes);
app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);


// 404 handler
app.all(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// Error handler
app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("listings/error", { statusCode, message });
});

app.listen(3000, () => console.log("Port is listening"));
