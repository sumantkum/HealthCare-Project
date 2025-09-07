// const Patient = require('../models/Patient');
import Patient from "../models/Patient.js";


// create patient

export const createPatient = async(req, res) => {
  try {
    const patientData = { user_id: req.user.id, ...req.body };
    const patient = await Patient.create(patientData);
    res.status(201).json({ message: 'Patient created successfully', patient });
    
  } catch (error) {
    console.error('Create patient error: ', error);
    res.status(500).json({ error: 'Internal server error'}); 
  }
};

// show all patients 
export const getPatients = async(req, res) => {

  try {
    const patients = await Patient.findByUserId(req.user.id);
    res.json({ message: 'Patients retrived successfully', patients });
  
  } catch (error) {
    console.error('Get patients error: ', error);
    res.status(500).json({ error: 'Internal server error' });
  
  }
};

// show By Id patients
export const getPatientById = async(req, res) => {

  try {
    const patient = await Patient.findById(req.params.id);

    if(!patient) {
      return res.status(404).json({error: 'Patient not foun'});
    }

    if(patient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json({ message: 'Patient retrived successfully', patient});
    
  } catch (error) {
    console.error('Get patient error:',error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


// update patient
export const updatePatient = async(req, res) => {
  try {

    const existingPatient = await Patient.findById(req.params.id);
    if(!existingPatient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    if(existingPatient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied'});
    }

    const patient = await Patient.update(req.params.id, req.body);
    res.json({ message: 'Patient updated successfully', patient });
    
  } catch (error) {
    console.error('Update patient error: ', error);
    res.status(500).json({ error: 'Internal server error' });
    
  }
};


// delete patient
export const deletePatient = async(req, res) => {

  try {

    const existingPatient = await Patient.findById(req.params.id);
    if(!existingPatient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    if(existingPatient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const patient = await Patient.delete(req.params.id);
    res.json({ message: 'Patient deleted successfully', patient })
    
  } catch (error) {
    console.error('Update patient error: ', error);
    res.status(500).json({ error: 'Internal server error' });  
  }

};


// export default { createPatient, getPatients, getPatientById, updatePatient, deletePatient };


