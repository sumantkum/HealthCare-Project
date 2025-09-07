import PatientDoctorMapping from '../models/PatientDoctorMapping.js';
import Patient from '../models/Patient.js';


// create Mapping
export const createMapping = async(req, res) => {

  try {

    const patient = await Patient.findById(req.body.patient_id);
    if(!patient) {
      return res.status(404).json({ error: 'Patient not found' });
  
    }
    if(patient.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const mapping = await PatientDoctorMapping.create(req.body);

    res.status(201).json({ message: 'Doctor assigned to patient successfully', mapping });
    
  } catch (error) {
    console.error('Create mapping error: ', error);
      if (error.code === '23505') {
      return res.status(400).json({ error: 'This doctor is already assigned to this patient' });
      }
      if (error.code === '23503') {
      return res.status(400).json({ error: 'Invalid patient or doctor ID' });
      }
    res.status(500).json({ error: 'Internal server error' });
  }
};


// get mappings
export const getMappings = async(req, res) => {
  try {
    const mapping = await PatientDoctorMapping.findAll();
    res.json({ message: 'Mappings retrieved successfully', mapping });

  } catch (error) {
    console.error('Get mappings error: ', error);
    res.status(500).json({error: 'Internal server error'})
  }
};


// get mapping by patient by Id
export const getMappingsByPatientId = async(req, res) => {

  try {
    const patient = await Patient.findById(req.params.patientId);

    if(!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    if(patient.user_id !== req.user.id) {
      return res.status(403).json({error: 'Access denied'});
    }
    const mapping = await PatientDoctorMapping.findByPatientId(req.params.patientId);
    res.json({ message: 'Mappings retrieved successfully', mapping });
    
  } catch (error) {
    console.error('Get mappings by patient error: ', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


// delete Mapping
export const deleteMapping = async(req, res) => {

  try {

    const mapping = await PatientDoctorMapping.delete(req.params.id);
    if(!mapping) {
      return res.status(404).json({ error: "Mapping not found" });
    }
    res.json({ message: 'Mapping deleted successfully', mapping });
    
  } catch (error) {
    console.error('Delete mapping error: ', error);
    res.status(500).json({error: "Internal server error"});
    
  }
};


