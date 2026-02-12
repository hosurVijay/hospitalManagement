import express from "express";

import { db } from "./db/index.js";

import { app } from "./app.js";

const PORT = 8081;

try {
  await db.query("SELECT 1");
  console.log("✅ Database connected successfully");
} catch (error) {
  console.error("❌ Database connection failed:", error.message);
}

app.listen(process.env.PORT || PORT, () => {
  console.log("Server is listing on PORT:", process.env.PORT || PORT);
});
