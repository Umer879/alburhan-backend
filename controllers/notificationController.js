const Notification = require('../models/notificationModel')

// ✅ Get all non-deleted notifications (Super Admin)
exports.getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ isDeleted: false }).sort({ createdAt: -1 })
    res.status(200).json(notifications)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' })
  }
}

// ✅ Send notification (Super Admin)
exports.sendNotification = async (req, res) => {
  try {
    const { message } = req.body

    if (!message) {
      return res.status(400).json({ success: false, msg: 'Message is required' })
    }

    const notification = await Notification.create({
      message,
      isDeleted: false, // ensure this is set
    })

    res.status(201).json(notification)
  } catch (err) {
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

// ✅ Get ALL notifications (for Admins or logs — includes deleted)
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 })
    res.status(200).json(notifications)
  } catch (err) {
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

// ✅ Update a notification (message only)
exports.updateNotification = async (req, res) => {
  try {
    const { id } = req.params
    const { message } = req.body

    const updatedNotification = await Notification.findByIdAndUpdate(
      id,
      { message },
      { new: true }
    )

    if (!updatedNotification) {
      return res.status(404).json({ success: false, msg: 'Notification not found' })
    }

    res.status(200).json(updatedNotification)
  } catch (err) {
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

// ✅ Soft Delete a notification
exports.deleteNotification = async (req, res) => {
  const { id } = req.params

  try {
    const deleted = await Notification.findByIdAndUpdate(id, { isDeleted: true }, { new: true })

    if (!deleted) {
      return res.status(404).json({ error: 'Notification not found' })
    }

    res.status(200).json({ message: 'Soft deleted successfully' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to soft delete' })
  }
}
