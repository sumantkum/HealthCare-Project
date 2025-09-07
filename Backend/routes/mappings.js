import express from 'express';
import {createMapping , getMappings, getMappingsByPatientId, deleteMapping} from '../controllers/mappingController.js';
import authenticate from '../middleware/auth.js';
import { validateMapping } from '../middleware/validation.js';


const router = express.Router();

router.use(authenticate);
router.post('/', validateMapping, createMapping);
router.get('/', getMappings);
router.get('/:patientId', getMappingsByPatientId);
router.delete('/:id', deleteMapping);

export default router;
