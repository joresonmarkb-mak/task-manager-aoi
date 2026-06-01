import {Router} from 'express';
import protect from '../middleware/protect.js';
import roleCheck from '../middleware/roleCheck.js';
import { addMember, createProject, deleteProject, getProject } from '../controller/project.controller.js';

const router = Router();

router.get('/', protect, getProject);
router.post('/',protect, roleCheck('admin'),createProject);
router.patch('/:id/member', protect, roleCheck('admin'),addMember);
router.delete('/:id', protect, roleCheck('admin'), deleteProject);

export default router;