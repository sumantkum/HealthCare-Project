
import express from 'express';
import { 
  createPatient, 
  getPatients, 
  getPatientById, 
  updatePatient, 
  deletePatient 
} from '../controllers/patientController';
import authenticate from '../middleware/auth';
import { validatePatient } from '../middleware/validation';

const router = express.Router();

router.use(authenticate);

router.post('/', validatePatient, createPatient);
router.get('/', getPatients);
router.get('/:id', getPatientById);
router.put('/:id', validatePatient, updatePatient);
router.delete('/:id', deletePatient);

module.exports = router;