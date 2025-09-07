import pool from "../config/database.js";

class Doctor {
    static async create(doctorData) {
        const {user_id, first_name, last_name, specialization, contact_number, license_number, years_of_experience} = doctorData;
        const query = `
            INSERT INTO doctors (user_id, first_name, last_name, specialization, contact_number, license_number, years_of_experience) 
            VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING *
        `;

        const result = await pool.query(query, [
            user_id, first_name, last_name, specialization, contact_number, license_number, years_of_experience
        ]);
        return result.rows[0];
    }

    static async findAll(){
        const query = 'SELECT * FROM doctors';
        const result = await pool.query(query);
        return result.rows;
    }
    
    static async findById(id){
        const query = 'SELECT * FROM doctors WHERE id = $1';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async update(id, doctorData) {
        const {first_name, last_name, specialization, contact_number, license_number, years_of_experience} = doctorData;

        const query = `
        UPDATE doctors SET first_name = $1, last_name = $2, specialization = $3, contact_number = $4, license_number = $5, years_of_experience = $6, updated_at = CURRENT_TIMESTAMP WHERE id = $7 RETURNING * `;

        const result = await pool.query(query, [
            first_name, last_name, specialization, contact_number, license_number, years_of_experience, id
        ]);
        return result.rows[0];
    }

    static async delete(id) {
        const query = 'DELETE FROM doctors WHERE id = $1 RETURNING *';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }
}

export default Doctor;

