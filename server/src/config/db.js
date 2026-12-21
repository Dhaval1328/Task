import dns from 'node:dns';
import mongoose from 'mongoose';

/**
 * Connect to MongoDB Atlas using MONGODB_URI from environment variables.
 * Automatically retries with public DNS resolvers if Node's c-ares SRV lookup
 * is refused by the local/ISP DNS server on Windows.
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
    if (
      uri.startsWith('mongodb+srv://') &&
      error.message.includes('querySrv')
    ) {
      console.warn(
        '[DB] SRV DNS lookup failed with system DNS; retrying via 8.8.8.8 / 1.1.1.1...'
      );
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        const conn = await mongoose.connect(uri, {
          serverSelectionTimeoutMS: 8000,
        });
        console.log(`[DB] Connected to MongoDB Atlas: ${conn.connection.host}`);
        return true;
      } catch (retryError) {
        console.error(
          `[DB] MongoDB Atlas connection error: ${retryError.message}`
        );
        console.info(
          '[DB] Tip: In MongoDB Atlas -> Connect -> Drivers, copy the standard "mongodb://" ' +
            '(non-SRV) connection string if your network blocks DNS SRV queries, and verify Network Access IP whitelist.'
        );
        return false;
      }
    }

    console.error(`[DB] MongoDB Atlas connection error: ${error.message}`);
    return false;
  }
}
