require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const patientRoutes = require('./routes/patientRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const billingRoutes = require('./routes/billingRoutes');
const prescriptionRoutes = require('./routes/prescriptionRoutes');

const app = express();


// ======================
// MIDDLEWARE
// ======================
app.use(cors());

app.use(express.json());


// ======================
// ROUTES
// ======================
app.use('/api/patients', patientRoutes);

app.use('/api/doctors', doctorRoutes);

app.use('/api/appointments', appointmentRoutes);

app.use('/api/billing', billingRoutes);

app.use('/api/prescriptions', prescriptionRoutes);


// ======================
// TEST ROUTE
// ======================
app.get('/', (req, res) => {

  res.send('Hospital API Running');

});


// ======================
// DATABASE
// ======================
mongoose.connect(process.env.MONGO_URI)

.then(() => {

  console.log('MongoDB Connected');

  app.listen(5000, () => {

    console.log('Server running on port 5000');

  });

})

.catch((error) => {

  console.log('DB Error:', error.message);

});