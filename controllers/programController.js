const Program = require('../models/programModel');

// ➕ Create Program
exports.createProgram = async (req, res) => {
  try {
    const { title, des, startDate } = req.body;
    const image = req.file ? req.file.filename : null;

    const newProgram = new Program({
      title,
      des,
      startDate,
      image,
      isDeleted: false,
    });

    await newProgram.save();

    res.status(201).json({ message: 'Program added successfully', program: newProgram });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add program', error });
  }
};

// 📋 Get All (Non-deleted) Programs
exports.getAllPrograms = async (req, res) => {
  try {
    const programs = await Program.find({ isDeleted: false }).sort({ createdAt: -1 });
    res.status(200).json(programs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch programs', error });
  }
};

// 📄 Get Program by ID (Only if not deleted)
exports.getProgramById = async (req, res) => {
  try {
    const program = await Program.findOne({ _id: req.params.id, isDeleted: false });
    if (!program) return res.status(404).json({ message: 'Program not found' });

    res.status(200).json(program);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch program', error });
  }
};

// ✏️ Update Program (Only if not deleted)
exports.updateProgram = async (req, res) => {
  try {
    const { title, des, startDate } = req.body;
    const updateFields = { title, des, startDate };

    if (req.file) {
      updateFields.image = req.file.filename;
    }

    const updatedProgram = await Program.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      updateFields,
      { new: true }
    );

    if (!updatedProgram) {
      return res.status(404).json({ message: 'Program not found or already deleted' });
    }

    res.status(200).json({ message: 'Program updated successfully', program: updatedProgram });
  } catch (error) {
    console.error('Update Program Error:', error);
    res.status(500).json({
      message: 'Failed to update program',
      error: error.message || error,
    });
  }
};

// ❌ Soft Delete Program
exports.deleteProgram = async (req, res) => {
  try {
    const deletedProgram = await Program.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!deletedProgram) return res.status(404).json({ message: 'Program not found or already deleted' });

    res.status(200).json({ message: 'Program soft deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete program', error });
  }
};
