const Detail = require('../models/detailsModel');

// ➕ Add Detail
exports.addDetail = async (req, res) => {
  try {
    const { status, startDate, endDate, batch } = req.body;
    const newDetail = new Detail({ status, startDate, endDate, batch, isDeleted: false });
    await newDetail.save();
    res.status(201).json(newDetail);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📋 Get All Details (only not deleted)
exports.getAllDetails = async (req, res) => {
  try {
    const details = await Detail.find({ isDeleted: false }).sort({ createdAt: -1 });
    res.status(200).json(details);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📄 Get One Detail by ID (only if not deleted)
exports.getDetailById = async (req, res) => {
  try {
    const detail = await Detail.findOne({ _id: req.params.id, isDeleted: false });
    if (!detail) {
      return res.status(404).json({ success: false, message: 'Detail not found' });
    }
    res.status(200).json(detail);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✏️ Update Detail (only if not deleted)
exports.updateDetail = async (req, res) => {
  try {
    const { status, startDate, endDate, batch } = req.body;
    const updatedDetail = await Detail.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { status, startDate, endDate, batch },
      { new: true }
    );
    if (!updatedDetail) {
      return res.status(404).json({ success: false, message: 'Detail not found or deleted' });
    }
    res.status(200).json(updatedDetail);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ❌ Soft Delete Detail
exports.deleteDetail = async (req, res) => {
  try {
    const deletedDetail = await Detail.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!deletedDetail) {
      return res.status(404).json({ success: false, message: 'Detail not found or already deleted' });
    }
    res.status(200).json({ success: true, message: 'Detail soft deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
