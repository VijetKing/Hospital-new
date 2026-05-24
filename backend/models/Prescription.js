const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },

  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },

  medicine: {
    type: String,
    required: true
  },

  dosage: {
    type: String,
    required: false
  }

});

module.exports = mongoose.model(
  'Prescription',
  prescriptionSchema
);