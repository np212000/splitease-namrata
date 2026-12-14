
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");

    const connection = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );
  } catch (error) {
    console.error("\nMongoDB connection failed!");
    console.error("Error:", error.message);

    if (error.reason?.servers) {
      console.log("\nIndividual server errors:");

      for (const [address, server] of error.reason.servers) {
        console.log(`\nServer: ${address}`);
        console.log(
          "Underlying error:",
          server.error?.message || "No detailed error available"
        );
      }
    }

    process.exit(1);
  }
};

module.exports = connectDB;
