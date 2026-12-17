import mongoose from 'mongoose';

// Checks that the :id in the URL is a valid MongoDB ObjectId
const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid employee ID' });
  }
  next();
};

export default validateId;