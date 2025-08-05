const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { email, password, first_name, last_name, role = 'user' } = userData;
    
    // Hash password if provided
    const password_hash = password ? await bcrypt.hash(password, 12) : null;
    
    const query = `
      INSERT INTO users (email, password_hash, first_name, last_name, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, email, first_name, last_name, role, created_at
    `;
    
    const values = [email, password_hash, first_name, last_name, role];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await db.query(query, [email]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  static async findByGoogleId(googleId) {
    const query = 'SELECT * FROM users WHERE google_id = $1';
    const result = await db.query(query, [googleId]);
    return result.rows[0];
  }

  static async createOrUpdateGoogleUser(googleData) {
    const { google_id, email, first_name, last_name, avatar_url } = googleData;
    
    // Check if user exists
    let user = await this.findByGoogleId(google_id);
    
    if (user) {
      // Update existing user
      const query = `
        UPDATE users 
        SET email = $1, first_name = $2, last_name = $3, avatar_url = $4, email_verified = true
        WHERE google_id = $5
        RETURNING *
      `;
      const result = await db.query(query, [email, first_name, last_name, avatar_url, google_id]);
      return result.rows[0];
    } else {
      // Create new user
      const query = `
        INSERT INTO users (google_id, email, first_name, last_name, avatar_url, email_verified)
        VALUES ($1, $2, $3, $4, $5, true)
        RETURNING *
      `;
      const result = await db.query(query, [google_id, email, first_name, last_name, avatar_url]);
      return result.rows[0];
    }
  }

  static async verifyPassword(user, password) {
    return await bcrypt.compare(password, user.password_hash);
  }

  static async updatePassword(userId, newPassword) {
    const password_hash = await bcrypt.hash(newPassword, 12);
    const query = 'UPDATE users SET password_hash = $1 WHERE id = $2 RETURNING id';
    const result = await db.query(query, [password_hash, userId]);
    return result.rows[0];
  }
}

module.exports = User; 