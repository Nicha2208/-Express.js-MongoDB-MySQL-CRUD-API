const mongoose = require('mongoose');
const canSchema = new mongoose.Schema({
  citizenId: { type: String, required: true, unique: true }, // เลขประจำตัวประชาชน 13 หลัก
  fullName: { type: String, required: true },                // ชื่อ-นามสกุล
  dateOfBirth: { type: Date, required: true },               // วันเกิด
  gender: { type: String, enum: ['ชาย', 'หญิง', 'อื่นๆ'], required: true }, // เพศ
  address: {
    houseNo: { type: String, required: true },               // บ้านเลขที่
    village: { type: String },                               // หมู่บ้าน
    subDistrict: { type: String, required: true },           // ตำบล
    district: { type: String, required: true },              // อำเภอ
    province: { type: String, required: true },              // จังหวัด
    postalCode: { type: String, required: true }             // รหัสไปรษณีย์
  },
  issueDate: { type: Date, required: true },                 // วันออกบัตร
  expiryDate: { type: Date, required: true }                 // วันหมดอายุบัตร
}, { timestamps: true });
module.exports = mongoose.model('user', canSchema);