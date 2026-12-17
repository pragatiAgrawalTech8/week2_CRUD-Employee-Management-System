import express from 'express';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
} from '../controllers/employeeController.js';
import validateId from '../middleware/validateId.js';

const router = express.Router();

// /api/employees
router.route('/')
  .get(getEmployees)
  .post(createEmployee);

// /api/employees/:id
router.route('/:id')
  .get(validateId, getEmployeeById)
  .put(validateId, updateEmployee)
  .delete(validateId, deleteEmployee);

export default router;