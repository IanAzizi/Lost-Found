const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const session = require("express-session");
const MongoStore = require("connect-mongo");

dotenv.config();

const app = express();

// View engine
app.set("view engine", "ejs");

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Session middleware
app.use(session({
    secret: process.env.SESSION_SECRET || "secretKey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions"
    })
}));

// DB connection
mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ DB Error:", err));

// Authentication middleware
function requireLogin(req, res, next) {
    if (!req.session.userId) {
        return res.redirect("/auth/login");
    }
    next();
}

// Routes
const authRoutes = require("./routes/auth");
const itemsRoutes = require("./routes/items");

// Mount routes
app.use("/auth", authRoutes);
app.use("/", itemsRoutes); // مسیرها مستقیم باشه: /dashboard, /add, /search

// Home page (optional landing)
app.get("/", (req, res) => {
    res.render("home"); // یه فایل home.ejs بساز که لینک ورود و جستجو داشته باشه
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
