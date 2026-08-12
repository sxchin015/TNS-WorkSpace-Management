import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({

  name: {

    type: String,

    required: true

  },

  email: {

    type: String,

    required: true,

    unique: true

  },

  role: {

    type: String,

    required: true

  },

  department: {

    type: String,

    required: true

  }

}, {

  timestamps: true // Automatically creates 'createdAt' and 'updatedAt'

});

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;