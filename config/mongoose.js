const mongoose = require("mongoose");

const connectDB = async (config) => {
    try {
        const conn = mongoose.connect(config.MONGO_URI, {
            // useNewUrlParser: true,
            // useUnifiedTopology: true,
        })
    }
    catch (error) {
        console.log("Error while connecting to mongo db");
        process.exit(1);
    }
}


mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});

mongoose.connection.on('error', err => {
  console.error('MongoDB error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

module.exports = {
    connectDB: connectDB
}