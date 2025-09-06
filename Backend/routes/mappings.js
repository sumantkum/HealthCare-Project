const express = require('express');
import { 
  createDoctor, 
  getDoctors, 
  getDoctorById, 
  updateDoctor, 
  deleteDoctor 
} from '../controllers/doctorController';
import authenticate from '../middleware/auth'
import { validateDoctor } from '../middleware/validation';

const router = express.Router();

router.use(authenticate);

router.post('/', validateDoctor, createDoctor);
router.get('/', getDoctors);
router.get('/:id', getDoctorById);
router.put('/:id', validateDoctor, updateDoctor);
router.delete('/:id', deleteDoctor);

module.exports = router;