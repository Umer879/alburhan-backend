const Admin = require('../models/adminModel');

// Get all admins (only not deleted)
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({ isDeleted: false });
    res.json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single admin by ID (only if not deleted)
exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findOne({ _id: req.params.id, isDeleted: false });
    if (!admin) return res.status(404).json({ message: 'Admin not found' });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add new admin
exports.addAdmin = async (req, res) => {
  const { name, email, password, phone } = req.body;

  try {
    const newAdmin = new Admin({ name, email, password, phone });
    await newAdmin.save();
    res.status(201).json(newAdmin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update admin (only if not deleted)
exports.updateAdmin = async (req, res) => {
  try {
    const updatedAdmin = await Admin.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true }
    );
    if (!updatedAdmin) return res.status(404).json({ message: 'Admin not found' });
    res.json(updatedAdmin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Soft delete admin (set isDeleted: true)
exports.deleteAdmin = async (req, res) => {
  try {
    const deletedAdmin = await Admin.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!deletedAdmin) return res.status(404).json({ message: 'Admin not found' });
    res.json({ message: 'Admin deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
