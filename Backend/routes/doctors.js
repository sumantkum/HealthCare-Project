import express from 'express';
import {createDoctor, getDoctors, getDoctorById, updateDoctor, deleteDoctor} from '../controllers/doctorController.js';
import authenticate from '../middleware/auth.js';
import { validateDoctor } from '../middleware/validation.js';

const router = express.Router();
router.use(authenticate);

router.post('/', validateDoctor, createDoctor);
router.get('/', getDoctors);
router.get('/:id', getDoctorById);
router.put('/:id', validateDoctor, updateDoctor);
router.delete('/:id', deleteDoctor);

export default router;
