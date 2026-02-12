import mysql from "mysql2/promise.js";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "hospitalManagement",
});

export { db };
