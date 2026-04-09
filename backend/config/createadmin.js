import dotenv from "dotenv";
dotenv.config(); // ✅ MUST BE FIRST

import bcrypt from "bcryptjs";
import db from "./db.js";

const createAdmin = async () => {
  const username = "admin";
  const password = "admin123";

  const hashedPassword = await bcrypt.hash(password, 10);

  const query = `
    INSERT INTO admins (username, password)
    VALUES (?, ?)
  `;

  db.query(query, [username, hashedPassword], (err, result) => {
    if (err) {
      console.error("Error:", err);
    } else {
      console.log("✅ Admin created successfully!");
    }
    process.exit();
  });
};

createAdmin();