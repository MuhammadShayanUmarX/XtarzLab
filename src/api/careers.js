import db from "../database/database.js";

// Get all careers
export const getAllCareers = () => {
  const stmt = db.prepare("SELECT * FROM careers ORDER BY created_at DESC");
  return stmt.all();
};

// Get career by ID
export const getCareerById = (id) => {
  const stmt = db.prepare("SELECT * FROM careers WHERE id = ?");
  return stmt.get(id);
};

// Create new career
export const createCareer = (careerData) => {
  const stmt = db.prepare(`
    INSERT INTO careers (title, department, description, requirements, skills, location, type, experience, category, status, salary_min, salary_max)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    careerData.title,
    careerData.department,
    careerData.description,
    careerData.requirements,
    careerData.skills,
    careerData.location,
    careerData.type,
    careerData.experience,
    careerData.category,
    careerData.status || 'open',
    careerData.salary_min,
    careerData.salary_max
  );
  
  return result.lastInsertRowid;
};

// Update career
export const updateCareer = (id, careerData) => {
  const stmt = db.prepare(`
    UPDATE careers 
    SET title = ?, department = ?, description = ?, requirements = ?, skills = ?, 
        location = ?, type = ?, experience = ?, category = ?, status = ?, 
        salary_min = ?, salary_max = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  return stmt.run(
    careerData.title,
    careerData.department,
    careerData.description,
    careerData.requirements,
    careerData.skills,
    careerData.location,
    careerData.type,
    careerData.experience,
    careerData.category,
    careerData.status,
    careerData.salary_min,
    careerData.salary_max,
    id
  );
};

// Delete career
export const deleteCareer = (id) => {
  const stmt = db.prepare("DELETE FROM careers WHERE id = ?");
  return stmt.run(id);
};

// Get careers by category
export const getCareersByCategory = (category) => {
  const stmt = db.prepare("SELECT * FROM careers WHERE category = ? ORDER BY created_at DESC");
  return stmt.all(category);
};

// Get open careers
export const getOpenCareers = () => {
  const stmt = db.prepare("SELECT * FROM careers WHERE status = 'open' ORDER BY created_at DESC");
  return stmt.all();
};

// Get career statistics
export const getCareerStats = () => {
  const total = db.prepare("SELECT COUNT(*) as count FROM careers").get();
  const open = db.prepare("SELECT COUNT(*) as count FROM careers WHERE status = 'open'").get();
  const closed = db.prepare("SELECT COUNT(*) as count FROM careers WHERE status = 'closed'").get();
  
  const categories = db.prepare(`
    SELECT category, COUNT(*) as count 
    FROM careers 
    GROUP BY category
  `).all();
  
  return {
    total: total.count,
    open: open.count,
    closed: closed.count,
    categories
  };
};
