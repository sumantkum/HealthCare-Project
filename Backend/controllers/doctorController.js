
import Doctor from '../models/Doctor.js';


// create doctor list;
export const createDoctor = async(req, res) => {
  try {
    const doctorData = { user_id: req.user.id, ...req.body };
    const doctor = await Doctor.create(doctorData);
    res.status(201).json({ message: 'Doctor created successfully', doctor }); 
    
  } catch (error) {
    console.error('Create doctor error: ', error);
    
    if(error.code == '23505'){
      return res.status(400).json({ error: 'License number already exists'});
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};


// get All doctor
export const getDoctors = async(req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.json({ message: 'Doctors retrieved successfully', doctors});
  } catch (error) {
    console.error('Get doctors error: ', error);
    res.status(500).json({ error: "Internal server error" }); 
  }
};


// get doctor by Id
export const getDoctorById = async(req, res) => {

  try {
    const doctor = await Doctor.findById(req.params.id);
    if(!doctor) {
      return res.status(404).json({error: 'Doctor not found'});
    }
    res.json({ message: 'Doctor retrieved successfully', doctor});

  } catch (error) {
    console.error('Get doctor error:', error);
    res.status(500).json({ error: 'Internal server error'});
  }
};


// update doctor
export const updateDoctor = async(req, res) => {

  try {
    const existingDoctor = await Doctor.findById(req.params.id);
    if(!existingDoctor) {
      return res.status(404).json({error: 'Doctor not found'});
    }

    if(existingDoctor.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const doctor = await Doctor.update(req.params.id, req.body);

    res.json({
      message: 'Doctor updated successfully',
      doctor,
    });
  } catch (error) {
    console.error('Update doctor error: ', error);
    if(error.code === '23505'){
      return res.status(400).json({ error: 'License number already exists' });
    }
    res.status(500).json({ error: 'Internal server error' })  
  }
};


// delete doctor
export const deleteDoctor = async(req, res) => {

  try {

    const existingDoctor = await Doctor.findById(req.params.id);
    
    if(!existingDoctor) {
      return res.status(404).json({ error: 'Doctor not found'});
    }

    if(existingDoctor.user_id !== req.user.id) {
      return res.status(403).json({error: "Access denied"});
    }
    const doctor = await Doctor.delete(req.params.id);
    res.json({ message: 'Doctor deleted successfully', doctor});
    
  } catch (error) {
    console.error('Delete doctor error: ', error);
    res.status(500).json({error: 'Internal server error'});
    
  }
};
