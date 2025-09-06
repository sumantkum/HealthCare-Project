const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long' });
  }
  
  next();
};

const validatePatient = (req, res, next) => {
  const { first_name, last_name, date_of_birth, gender, contact_number, address } = req.body;
  
  if (!first_name || !last_name || !date_of_birth || !gender || !contact_number || !address) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  if (!['M', 'F', 'O'].includes(gender)) {
    return res.status(400).json({ error: 'Gender must be M, F, or O' });
  }
  
  next();
};

const validateDoctor = (req, res, next) => {
  const { first_name, last_name, specialization, contact_number, license_number, years_of_experience } = req.body;
  
  if (!first_name || !last_name || !specialization || !contact_number || !license_number || !years_of_experience) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  next();
};

const validateMapping = (req, res, next) => {
  const { patient_id, doctor_id } = req.body;
  
  if (!patient_id || !doctor_id) {
    return res.status(400).json({ error: 'Patient ID and Doctor ID are required' });
  }
  
  next();
};

module.exports = {validateRegistration,validatePatient,validateDoctor, validateMapping};