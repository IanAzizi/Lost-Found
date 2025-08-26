const express = require("express");
const router = express.Router();
const LostItem = require("../models/LostItem");
const requireLogin = require("../middlewares/auth");

// داشبورد پرسنل
router.get("/dashboard", requireLogin, async (req, res) => {
    const items = await LostItem.find().sort({ date: -1 });
    res.render("dashboard", { items });
});

// فرم افزودن آیتم
router.get("/add", requireLogin, (req, res) => {
    res.render("addItem");
});

router.post("/add", requireLogin, async (req, res) => {
    const { type, uniqueCode, description } = req.body;
    const newItem = new LostItem({ type, uniqueCode, description });
    await newItem.save();
    res.redirect("/dashboard");
});

// جستجوی مشتری
router.get("/search", (req, res) => {
    res.render("search");
});

router.post("/search", async (req, res) => {
    const { uniqueCode } = req.body;
    const item = await LostItem.findOne({ uniqueCode });
    if (item) {
        res.render("result", { found: true, item });
    } else {
        res.render("result", { found: false });
    }
});

module.exports = router;
