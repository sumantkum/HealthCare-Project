import pool from '../config/database.js';

class Patient {
    static async create(patientData) {

        const {user_id, first_name, last_name, date_of_birth, gender, contact_number, address, medical_history} = patientData;
        const query = `
            INSERT INTO patients (user_id, first_name, last_name, date_of_birth, gender, contact_number, address, medical_history)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`;

        const result = await pool.query(query, [
            user_id, first_name, last_name, date_of_birth, gender, contact_number, address, medical_history
        ]);
        return result.rows[0];
    }

    static async findByUserId(userId) {
        const query = 'SELECT * FROM patients WHERE user_id = $1';
        const result = await pool.query(query, [userId]);
        return result.rows;
    }

     static async findById(id) {
        const query = 'SELECT * FROM patients WHERE id = $1';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async update(id, patientData) {
        const {first_name, last_name, date_of_birth, gender, contact_number, address, medical_history} = patientData;

        const query = `
        UPDATE patients SET first_name = $1, last_name = $2, date_of_birth = $3, gender = $4, 
        contact_number = $5, address = $6, medical_history = $7, up dated_at = CURRENT_TIMESTAMP WHERE id = $8 RETURNING *
        `;

        const result = await pool.query(query, [
            first_name, last_name, date_of_birth, gender, contact_number, address, medical_history, id ]);
            return result.rows[0];
    }

    static async delete(id) {
        const query = 'DELETE FROM patients WHERE id = $1 RETURNING *';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }
}

export default Patient;




