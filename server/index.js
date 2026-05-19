const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');


const authRoutes = require('./src/routes/auth.js');
const eventRoutes = require('./src/routes/events.js')
const bookingRoutes = require('./src/routes/booking.js')

dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);  
app.use('/api/events', eventRoutes);     
app.use('/api/bookings', bookingRoutes);


mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));




const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})