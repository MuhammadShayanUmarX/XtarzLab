import db from '../database/database.js';

// Get all projects
export const getAllProjects = () => {
  const stmt = db.prepare('SELECT * FROM projects ORDER BY created_at DESC');
  return stmt.all();
};

// Get project by ID
export const getProjectById = (id) => {
  const stmt = db.prepare('SELECT * FROM projects WHERE id = ?');
  return stmt.get(id);
};

// Create new project
export const createProject = (projectData) => {
  const stmt = db.prepare(`
    INSERT INTO projects (title, description, category, technologies, image, link, github, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    projectData.title,
    projectData.description,
    projectData.category,
    projectData.technologies,
    projectData.image,
    projectData.link,
    projectData.github,
    projectData.status || 'draft'
  );
  
  return result.lastInsertRowid;
};

// Update project
export const updateProject = (id, projectData) => {
  const stmt = db.prepare(`
    UPDATE projects 
    SET title = ?, description = ?, category = ?, technologies = ?, 
        image = ?, link = ?, github = ?, status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);
  
  return stmt.run(
    projectData.title,
    projectData.description,
    projectData.category,
    projectData.technologies,
    projectData.image,
    projectData.link,
    projectData.github,
    projectData.status,
    id
  );
};

// Delete project
export const deleteProject = (id) => {
  const stmt = db.prepare('DELETE FROM projects WHERE id = ?');
  return stmt.run(id);
};

// Get projects by category
export const getProjectsByCategory = (category) => {
  const stmt = db.prepare('SELECT * FROM projects WHERE category = ? ORDER BY created_at DESC');
  return stmt.all(category);
};

// Get project statistics
export const getProjectStats = () => {
  const total = db.prepare('SELECT COUNT(*) as count FROM projects').get();
  const published = db.prepare('SELECT COUNT(*) as count FROM projects WHERE status = "published"').get();
  const drafts = db.prepare('SELECT COUNT(*) as count FROM projects WHERE status = "draft"').get();
  
  const categories = db.prepare(`
    SELECT category, COUNT(*) as count 
    FROM projects 
    GROUP BY category
  `).all();
  
  return {
    total: total.count,
    published: published.count,
    drafts: drafts.count,
    categories
  };
};
