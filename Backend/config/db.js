import mongoose from "mongoose";

export const dbConnect = async () => {
  try {
    await mongoose.connect(
      "mongodb://test:test123@ac-acls6kf-shard-00-00.ocqtsui.mongodb.net:27017,ac-acls6kf-shard-00-01.ocqtsui.mongodb.net:27017,ac-acls6kf-shard-00-02.ocqtsui.mongodb.net:27017/Quirex?ssl=true&replicaSet=atlas-12bsgg-shard-0&authSource=admin&retryWrites=true&w=majority"
    );

    console.log("DB connected successfully...");
  } catch (error) {
    console.error("❌ DB connection error:");
    console.error(error.message);
    process.exit(1);
  }
};