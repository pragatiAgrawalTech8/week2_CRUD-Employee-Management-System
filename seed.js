// Run with: npm run seed
// Clears the collection and inserts sample employees for testing
import 'dotenv/config';
import mongoose from 'mongoose';
import Employee from './models/Employee.js'; // .js extension zaroori hai

const sampleEmployees = [
  { name: 'Aarav Sharma', department: 'Engineering', role: 'Software Engineer', salary: 75000, joinDate: '2024-01-15' },
  { name: 'Priya Verma',  department: 'Design',      role: 'UI/UX Designer',    salary: 62000, joinDate: '2024-03-10' },
  { name: 'Rohan Kapoor', department: 'Marketing',   role: 'SEO Specialist',    salary: 48000, joinDate: '2023-11-01' },
  { name: 'Neha Singh',   department: 'HR',          role: 'HR Manager',        salary: 70000, joinDate: '2022-07-20' }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Employee.deleteMany({});             // remove old data
    await Employee.insertMany(sampleEmployees);
    console.log('Sample employees inserted');
  } catch (error) {
    console.error('Seeding failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedDB();