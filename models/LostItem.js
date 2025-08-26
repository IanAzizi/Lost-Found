const mongoose = require("mongoose");

const LostItemSchema = new mongoose.Schema({
    type: { type: String, enum: ["identity", "general"], required: true }, 
    uniqueCode: { type: String }, // برای کارت ملی/بانکی
    description: { type: String },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("LostItem", LostItemSchema);
