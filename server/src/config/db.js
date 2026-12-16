import mongoose from 'mongoose';

/**
 * Connect to MongoDB Atlas using MONGODB_URI from environment variables.
 * Returns true when connected, or false if connection was skipped/failed.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<username>') || uri.includes('<password>')) {
    console.warn(
      '[DB] MONGODB_URI is missing or still uses placeholder credentials. ' +
        'Set a valid MongoDB Atlas connection string in server/.env.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[DB] Connected to MongoDB Atlas: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`[DB] MongoDB Atlas connection error: ${error.message}`);
    return false;
  }
}
