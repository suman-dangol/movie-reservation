import "dotenv/config";
import express from "express";
import prisma from "./config/database.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  prisma.$connect().then(() => {
    console.log("Connected to the database");
  });
  console.log("Prisma Client with Accelerate extension is set up");
});
