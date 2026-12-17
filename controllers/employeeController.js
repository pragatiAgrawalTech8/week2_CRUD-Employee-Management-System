import Employee from '../models/Employee.js';

// Fields that a client is allowed to send (blocks unwanted fields)
const ALLOWED_FIELDS = ['name', 'department', 'role', 'salary', 'joinDate'];

// Fields that the table can be sorted by
const SORTABLE_FIELDS = ['name', 'department', 'role', 'salary', 'joinDate', 'createdAt'];

// Copies only the allowed fields from the request body
const pickAllowedFields = (body) => {
  const data = {};
  ALLOWED_FIELDS.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
};

// Escapes special regex characters so user input cannot break the search
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ===== CREATE: POST /api/employees =====
export const createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create(pickAllowedFields(req.body));
    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

// ===== READ ALL: GET /api/employees?search=&sortBy=&order= =====
export const getEmployees = async (req, res, next) => {
  try {
    const { search, sortBy = 'createdAt', order = 'desc' } = req.query;

    // Build the search filter (matches name, department, or role)
    const filter = {};
    if (search && search.trim() !== '') {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');   // 'i' = case-insensitive
      filter.$or = [{ name: regex }, { department: regex }, { role: regex }];
    }

    // Allow sorting only by known fields
    const sortField = SORTABLE_FIELDS.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;

    const employees = await Employee.find(filter).sort({ [sortField]: sortOrder });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

// ===== READ ONE: GET /api/employees/:id =====
export const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

// ===== UPDATE: PUT /api/employees/:id =====
export const updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      pickAllowedFields(req.body),
      {
        new: true,            // return the updated document
        runValidators: true   // apply schema rules on update too
      }
    );
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

// ===== DELETE: DELETE /api/employees/:id =====
export const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted successfully', id: employee._id });
  } catch (error) {
    next(error);
  }
};