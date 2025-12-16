const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

// 1. Import model 'user' เข้ามาใช้งาน
const User = require("./database/models/user");
const app = express();
app.use(bodyParser.json());

// 2. เชื่อมต่อ MongoDB
mongoose.connect("mongodb://localhost:27017/66013672");

// --- CRUD API for Users ---

// 1. Create - สร้าง user ใหม่
app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 2. Read - ดึงข้อมูล user ทั้งหมด
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Read - ดึงข้อมูล user ตาม id
app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 4. Update - แก้ไขข้อมูล user
app.put("/api/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 5. Delete - ลบ user ตาม id
app.delete("/api/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- 👇 ส่วนที่เพิ่มเข้ามาใหม่ ---
// 6. Delete - ลบ user ทั้งหมด
app.delete("/api/users", async (req, res) => {
  try {
    await User.deleteMany({}); // ใช้ deleteMany กับ object ว่างๆ เพื่อลบทั้งหมด
    res.json({ message: "All users deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// --- ☝️ สิ้นสุดส่วนที่เพิ่มเข้ามาใหม่ ---

// เริ่มเซิร์ฟเวอร์
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
