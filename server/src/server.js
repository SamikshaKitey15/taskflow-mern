import "dotenv/config";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";

const port = process.env.PORT || 5000;

try {
  await connectDatabase();
  createApp().listen(port, () => {
    console.log(`TaskFlow API listening on http://localhost:${port}`);
  });
} catch (error) {
  console.error(`Unable to start server: ${error.message}`);
  process.exit(1);
}
