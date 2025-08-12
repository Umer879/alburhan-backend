const Campus = require('../models/campusModel');

// Get all campuses (only not deleted)
exports.getAllCampuses = async (req, res) => {
  try {
    const campuses = await Campus.find({ isDeleted: false });
    res.json(campuses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get one campus by ID (only if not deleted)
exports.getCampusById = async (req, res) => {
  try {
    const campus = await Campus.findOne({ _id: req.params.id, isDeleted: false });
    if (!campus) return res.status(404).json({ message: 'Campus not found' });
    res.json(campus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add new campus
exports.addCampus = async (req, res) => {
  const { campusName, location, established } = req.body;
  try {
    const newCampus = new Campus({ campusName, location, established });
    await newCampus.save();
    res.status(201).json(newCampus);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update campus (only if not deleted)
exports.updateCampus = async (req, res) => {
  try {
    const updatedCampus = await Campus.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedCampus) return res.status(404).json({ message: 'Campus not found or deleted' });
    res.json(updatedCampus);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Soft delete campus
exports.deleteCampus = async (req, res) => {
  try {
    const deletedCampus = await Campus.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!deletedCampus) return res.status(404).json({ message: 'Campus not found or already deleted' });
    res.json({ message: 'Campus soft-deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
