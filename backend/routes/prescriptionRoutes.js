const express = require('express');

const router = express.Router();

const Prescription = require('../models/Prescription');


// ==========================
// GET ALL PRESCRIPTIONS
// ==========================
router.get('/', async (req, res) => {

  try {

    const prescriptions = await Prescription.find()
      .populate('patientId')
      .populate('doctorId');

    res.json(prescriptions);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});


// ==========================
// ADD PRESCRIPTION
// ==========================
router.post('/', async (req, res) => {

  try {

    console.log(req.body);

    const {
      patientId,
      doctorId,
      medicine,
      dosage
    } = req.body;

    // Validation
    if (!patientId || !doctorId || !medicine) {

      return res.status(400).json({
        message: 'Patient, Doctor and Medicine are required'
      });

    }

    // Create
    const newPrescription = new Prescription({

      patientId,
      doctorId,
      medicine,
      dosage

    });

    // Save
    await newPrescription.save();

    // Populate
    const populatedPrescription = await Prescription.findById(newPrescription._id)
      .populate('patientId')
      .populate('doctorId');

    res.status(201).json(populatedPrescription);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});


// ==========================
// UPDATE PRESCRIPTION
// ==========================
router.put('/:id', async (req, res) => {

  try {

    const {
      medicine,
      dosage
    } = req.body;

    const updatedPrescription = await Prescription.findByIdAndUpdate(

      req.params.id,

      {
        medicine,
        dosage
      },

      {
        new: true
      }

    )
    .populate('patientId')
    .populate('doctorId');

    if (!updatedPrescription) {

      return res.status(404).json({
        message: 'Prescription not found'
      });

    }

    res.json(updatedPrescription);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});


// ==========================
// DELETE PRESCRIPTION
// ==========================
router.delete('/:id', async (req, res) => {

  try {

    const deletedPrescription = await Prescription.findByIdAndDelete(req.params.id);

    if (!deletedPrescription) {

      return res.status(404).json({
        message: 'Prescription not found'
      });

    }

    res.json({
      message: 'Prescription deleted successfully'
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});


module.exports = router;