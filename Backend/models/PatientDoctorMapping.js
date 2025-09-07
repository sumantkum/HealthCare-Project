import pool from "../config/database.js";

class PatientDoctorMapping {
  static async create(mappingData) {
    const { patient_id, doctor_id, notes } = mappingData;

    const query = `
      INSERT INTO patient_doctor_mapping (patient_id, doctor_id, notes, created_at, updated_at) 
      VALUES ($1, $2, $3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) 
      RETURNING *`;
    const result = await pool.query(query, [patient_id, doctor_id, notes]);
    return result.rows[0];
  }

  static async findAll() {
    const query = `
      SELECT pdm.*, p.first_name as patient_first_name, p.last_name as patient_last_name,
             d.first_name as doctor_first_name, d.last_name as doctor_last_name
      FROM patient_doctor_mapping pdm
      JOIN patients p ON pdm.patient_id = p.id
      JOIN doctors d ON pdm.doctor_id = d.id`;
    const result = await pool.query(query);
    return result.rows;
  }

  static async findByPatientId(patientId) {
    const query = `
      SELECT pdm.*, d.first_name, d.last_name, d.specialization
      FROM patient_doctor_mapping pdm
      JOIN doctors d ON pdm.doctor_id = d.id
      WHERE pdm.patient_id = $1`;

    const result = await pool.query(query, [patientId]);
    return result.rows;

  }

  static async delete(id) {
    const query = "DELETE FROM patient_doctor_mapping WHERE id = $1 RETURNING *";
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

export default PatientDoctorMapping;
