const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");

// صفحه ثبت‌نام پرسنل (فقط مدیر استفاده می‌کنه)
router.get("/register", (req, res) => {
    res.render("register");
});

router.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashed });
        await user.save();
        res.redirect("/auth/login");
    } catch (err) {
        res.send("Error: " + err.message);
    }
});

// صفحه ورود پرسنل
router.get("/login", (req, res) => {
    res.render("login");
});

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.send("User not found");

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.send("Wrong password");

        req.session.userId = user._id;
        res.redirect("/dashboard");
    } catch (err) {
        res.send("Error: " + err.message);
    }
});

// خروج
router.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/auth/login");
});

module.exports = router;
