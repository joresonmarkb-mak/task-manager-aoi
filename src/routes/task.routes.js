import {Router} from 'express';
import protect from '../middleware/protect.js';
import roleCheck from '../middleware/roleCheck.js';
import { createTask, deleteTask, getTask, updateTask } from '../controller/task.controller.js';



const router= Router();


router.get('/:projectId/tasks', protect, getTask);
router.post('/:projectId/tasks',protect, roleCheck('admin'),createTask);
router.patch('/tasks/:id', protect, roleCheck('admin','member'),updateTask);
router.delete('/tasks/:id',protect, roleCheck('admin'),deleteTask);

export default router;