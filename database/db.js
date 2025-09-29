import { configDotenv } from "dotenv";
import mongoose from "mongoose";
configDotenv();

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Successfully connected to DB");
  } catch (err) {
    console.log("Encountered error: " + err);
    process.exit(1); 
  }
};

export default connectToMongoDB;
