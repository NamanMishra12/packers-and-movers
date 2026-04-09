import db from "../config/db.js";

// ✅ Insert Lead
export const insertLead = (leadData) => {
  return new Promise((resolve, reject) => {
    const query = `
      INSERT INTO leads 
      (name, phone, email, from_location, to_location, message, from_page)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      leadData.name,
      leadData.phone,
      leadData.email || null,
      leadData.from_location,
      leadData.to_location,
      leadData.message || null,
      leadData.from_page || "unknown"
    ];

    db.query(query, values, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

// ✅ Get All Leads
export const fetchLeads = () => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT * FROM leads 
      ORDER BY created_at DESC
    `;

    db.query(query, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};


export const insertRateQuery = (data) => {
  return new Promise((resolve, reject) => {
    const query = `
      INSERT INTO rate_queries 
      (from_location, to_location, estimated_price)
      VALUES (?, ?, ?)
    `;

    const values = [
      data.from_location,
      data.to_location,
      data.estimated_price || null,
    ];

    db.query(query, values, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

export const fetchRateQueries = () => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT * FROM rate_queries
      ORDER BY created_at DESC
    `;

    db.query(query, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

export const updateLeadStatus = (id, status) => {
  return new Promise((resolve, reject) => {
    const query = `
      UPDATE leads 
      SET status = ? 
      WHERE id = ?
    `;

    db.query(query, [status, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};