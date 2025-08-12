const express = require('express')
const router = express.Router()
const {
  sendNotification,
  getAllNotifications, // Add this line
  getNotifications,
  updateNotification,
  deleteNotification,
} = require('../controllers/notificationController')

// ✅ POST: Send a notification
router.post('/send', sendNotification)

// ✅ GET: All non-deleted notifications (for frontend display)
router.get('/all', getAllNotifications) // 💡 use this in frontend

// ✅ GET: All (including deleted) — optional/logs
router.get('/', getNotifications)

// ✅ PUT: Update a notification
router.put('/:id', updateNotification)

// ✅ DELETE: Soft delete a notification
router.delete('/:id', deleteNotification) // 💡 Match this with frontend DELETE

module.exports = router
