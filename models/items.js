const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    type: { type: String, required: true },   // نوع آیتم: identity یا general
    uniqueCode: { type: String },             // کد اختیاری
    description: { type: String, required: true }, // توضیحات
    createdAt: { type: Date, default: Date.now }   // تاریخ ایجاد
});

module.exports = mongoose.model("Item", itemSchema);
