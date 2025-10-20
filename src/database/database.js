import Database from 'better-sqlite3';
import path from 'path';

// Create database connection
const dbPath = path.join(process.cwd(), 'xtarzlab.db');
const db = new Database(dbPath);

// Initialize tables
const initDatabase = () => {
  // Projects table
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT,
      technologies TEXT,
      image TEXT,
      link TEXT,
      github TEXT,
      status TEXT DEFAULT 'draft',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Blog posts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      excerpt TEXT,
      author TEXT,
      category TEXT,
      status TEXT DEFAULT 'draft',
      featured_image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Contact messages table
  db.exec(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT,
      message TEXT,
      status TEXT DEFAULT 'unread',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Settings table
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Careers table
  db.exec(`
    CREATE TABLE IF NOT EXISTS careers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      department TEXT,
      description TEXT,
      requirements TEXT,
      skills TEXT,
      location TEXT,
      type TEXT,
      experience TEXT,
      category TEXT,
      status TEXT DEFAULT 'open',
      salary_min INTEGER,
      salary_max INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insert default settings
  const settingsCount = db.prepare('SELECT COUNT(*) as count FROM settings').get();
  if (settingsCount.count === 0) {
    const insertSettings = db.prepare(`
      INSERT INTO settings (key, value) VALUES (?, ?)
    `);
    
    insertSettings.run('site_title', 'XtarzLab');
    insertSettings.run('contact_email', 'hello@xtarzlab.com');
    insertSettings.run('contact_phone', '+1 (555) 123-4567');
    insertSettings.run('company_address', '123 Innovation Street, Tech City, TC 12345');
  }

  // Insert sample projects
  const projectsCount = db.prepare('SELECT COUNT(*) as count FROM projects').get();
  if (projectsCount.count === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (title, description, category, technologies, image, link, github, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    insertProject.run(
      'AI-Powered Analytics Dashboard',
      'Advanced analytics platform using machine learning algorithms for predictive insights and real-time data visualization.',
      'ai-ml',
      'Python,TensorFlow,React,MongoDB',
      'gradient-1',
      '#',
      '#',
      'published'
    );
    
    insertProject.run(
      'E-Commerce Mobile App',
      'Full-featured cross-platform mobile application with payment integration, real-time inventory, and AI recommendations.',
      'mobile',
      'React Native,Node.js,MongoDB,Stripe',
      'gradient-2',
      '#',
      '#',
      'published'
    );
  }

  // Insert sample careers
  const careersCount = db.prepare('SELECT COUNT(*) as count FROM careers').get();
  if (careersCount.count === 0) {
    const insertCareer = db.prepare(`
      INSERT INTO careers (title, department, description, requirements, skills, location, type, experience, category, status, salary_min, salary_max)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    insertCareer.run(
      'Senior Full Stack Developer',
      'Engineering',
      'We are looking for a passionate Senior Full Stack Developer to join our team and help build cutting-edge web applications.',
      '5+ years of experience in full-stack development, strong knowledge of React, Node.js, and databases.',
      'React,Node.js,TypeScript,MongoDB,PostgreSQL,AWS',
      'Remote',
      'Full-time',
      '5+ years',
      'engineering',
      'open',
      80000,
      120000
    );
    
    insertCareer.run(
      'UI/UX Designer',
      'Design',
      'Join our design team to create beautiful and intuitive user experiences for our products.',
      '3+ years of UI/UX design experience, proficiency in Figma, Adobe Creative Suite.',
      'Figma,Adobe Creative Suite,Sketch,Prototyping,User Research',
      'New York',
      'Full-time',
      '3+ years',
      'design',
      'open',
      60000,
      90000
    );
    
    insertCareer.run(
      'AI/ML Engineer',
      'Engineering',
      'Work on cutting-edge AI and machine learning projects that will shape the future of technology.',
      'PhD or Master\'s in Computer Science, 3+ years of ML experience, Python, TensorFlow, PyTorch.',
      'Python,TensorFlow,PyTorch,Scikit-learn,Deep Learning,Computer Vision',
      'San Francisco',
      'Full-time',
      '3+ years',
      'engineering',
      'open',
      100000,
      150000
    );
  }
};

// Initialize database
initDatabase();

export default db;
