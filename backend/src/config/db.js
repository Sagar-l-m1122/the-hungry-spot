import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/the-hungry-spot');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    // Do not crash the application instantly, allow running on mock mode or keep trying
    console.warn('Backend server running, but MongoDB connection failed. Database operations will error.');
  }
};

export default connectDB;
