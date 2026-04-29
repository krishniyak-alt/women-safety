const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    console.log('Attempting to start MongoDB Memory Server for demo...');
    
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB Memory Server Connected: ${conn.connection.host}`);
    } catch (innerErr) {
      console.error('Failed to start MongoDB Memory Server. Please ensure MongoDB is running.');
      // Don't exit, let the app run (some features might fail but app won't crash)
    }
  }
};

module.exports = connectDB;
