import pool from "../config/database.js";
import bcrypt from "bcryptjs";

class User {
  static async create(userData) {
    const { name, email, password } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
        INSERT INTO users(name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, created_at
        `;

    const result = await pool.query(query, [name, email, hashedPassword]);
    return result.rows[0];

  }

  static async findByEmail(email) {
    const query = "SELECT * FROM users WHERE email = $1";
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }
}

export default User;
