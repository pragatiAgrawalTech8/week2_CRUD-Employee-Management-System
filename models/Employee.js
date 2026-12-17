import mongoose from 'mongoose';

// Schema defines the structure and validation rules of an employee document
const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [3, 'Name must be at least 3 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
      maxlength: [50, 'Department cannot exceed 50 characters']
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [50, 'Role cannot exceed 50 characters']
    },
    salary: {
      type: Number,
      required: [true, 'Salary is required'],
      min: [0, 'Salary cannot be negative']
    },
    joinDate: {
      type: Date,
      required: [true, 'Join date is required']
    }
  },
  {
    // Mongoose adds createdAt and updatedAt automatically
    timestamps: true
  }
);

// Indexes speed up search and filter queries
employeeSchema.index({ name: 1 });
employeeSchema.index({ department: 1 });

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;