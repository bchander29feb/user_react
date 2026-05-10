import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

import app from "./app";
import { connectDB } from "./config/db";

connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});
