const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); // Needed to serve static files
const auth = require('./middleware/auth')
require('dotenv').config();

// Route Imports
const authRoutes = require('./routes/authRoutes')
const adminRoutes = require('./routes/adminRoutes');
const campusRoutes = require('./routes/campusRoutes');
const programRoutes = require('./routes/programRoutes');
const studentRoutes = require('./routes/studentRoutes')
const detailsRoutes = require('./routes/detailsRoutes');
const notificationRoutes = require('./routes/notificationRoutes');


const app = express();


// Enable CORS (for frontend-backend communication)
app.use(cors());

// JSON middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (for uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));




// API Routes
app.use('/api/auth',  authRoutes);
app.use('/api/admin', auth,  adminRoutes);
app.use('/api/campus', auth,  campusRoutes);
app.use('/api/programs', auth,  programRoutes);
app.use('/api/students', auth,  studentRoutes);
app.use('/api/details', auth,  detailsRoutes);
app.use('/api/notifications', auth,  notificationRoutes);



// MongoDB Connection
mongoose.connect(process.env.DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ DB connection error:', err));

// Start Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
