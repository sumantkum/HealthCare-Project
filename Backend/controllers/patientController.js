// const Patient = require('../models/Patient');
import Patient from "../models/Patient";

const createPatient = async (req, res) => {
  try {
    const patientData = {
      user_id: req.user.id,
      ...req.body
    };
    
    const patient = await Patient.create(patientData);
    res.status(201).json({
      message: 'Patient created successfully',
      patient
    });
  } catch (error) {
    console.error('Create patient error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getPatients = async (req, res) => {
  try {
    const patients = await Patient.findByUserId(req.user.id);
    res.json({
      message: 'Patients retrieved successfully',
      patients
    });
  } catch (error) {
    console.error('Get patients error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    // Check if the patient belongs to the authenticated user
    if (patient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    res.json({
      message: 'Patient retrieved successfully',
      patient
    });
  } catch (error) {
    console.error('Get patient error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updatePatient = async (req, res) => {
  try {
    // First check if the patient exists and belongs to the user
    const existingPatient = await Patient.findById(req.params.id);
    
    if (!existingPatient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    if (existingPatient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const patient = await Patient.update(req.params.id, req.body);
    
    res.json({
      message: 'Patient updated successfully',
      patient
    });
  } catch (error) {
    console.error('Update patient error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deletePatient = async (req, res) => {
  try {
    // First check if the patient exists and belongs to the user
    const existingPatient = await Patient.findById(req.params.id);
    
    if (!existingPatient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    if (existingPatient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const patient = await Patient.delete(req.params.id);
    
    res.json({
      message: 'Patient deleted successfully',
      patient
    });
  } catch (error) {
    console.error('Delete patient error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient
};