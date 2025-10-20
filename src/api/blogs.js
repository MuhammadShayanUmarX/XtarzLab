import db from "../database/database.js";

// Get all blog posts
export const getAllBlogPosts = () => {
  const stmt = db.prepare("SELECT * FROM blog_posts ORDER BY created_at DESC");
  return stmt.all();
};

// Get blog post by ID
export const getBlogPostById = (id) => {
  const stmt = db.prepare("SELECT * FROM blog_posts WHERE id = ?");
  return stmt.get(id);
};

// Create new blog post
export const createBlogPost = (postData) => {
  const stmt = db.prepare(`
    INSERT INTO blog_posts (title, content, excerpt, author, category, status, featured_image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    postData.title,
    postData.content,
    postData.excerpt,
    postData.author,
    postData.category,
    postData.status || "draft",
    postData.featured_image
  );

  return result.lastInsertRowid;
};

// Update blog post
export const updateBlogPost = (id, postData) => {
  const stmt = db.prepare(`
    UPDATE blog_posts 
    SET title = ?, content = ?, excerpt = ?, author = ?, category = ?, 
        status = ?, featured_image = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);

  return stmt.run(
    postData.title,
    postData.content,
    postData.excerpt,
    postData.author,
    postData.category,
    postData.status,
    postData.featured_image,
    id
  );
};

// Delete blog post
export const deleteBlogPost = (id) => {
  const stmt = db.prepare("DELETE FROM blog_posts WHERE id = ?");
  return stmt.run(id);
};

// Get published blog posts
export const getPublishedBlogPosts = () => {
  const stmt = db.prepare(
    'SELECT * FROM blog_posts WHERE status = "published" ORDER BY created_at DESC'
  );
  return stmt.all();
};

// Get blog statistics
export const getBlogStats = () => {
  const total = db.prepare("SELECT COUNT(*) as count FROM blog_posts").get();
  const published = db
    .prepare(
      'SELECT COUNT(*) as count FROM blog_posts WHERE status = "published"'
    )
    .get();
  const drafts = db
    .prepare('SELECT COUNT(*) as count FROM blog_posts WHERE status = "draft"')
    .get();

  return {
    total: total.count,
    published: published.count,
    drafts: drafts.count,
  };
};
