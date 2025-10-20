import db from "../database/database.js";

// Get all messages
export const getAllMessages = () => {
  const stmt = db.prepare(
    "SELECT * FROM contact_messages ORDER BY created_at DESC"
  );
  return stmt.all();
};

// Get message by ID
export const getMessageById = (id) => {
  const stmt = db.prepare("SELECT * FROM contact_messages WHERE id = ?");
  return stmt.get(id);
};

// Create new message
export const createMessage = (messageData) => {
  const stmt = db.prepare(`
    INSERT INTO contact_messages (name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    messageData.name,
    messageData.email,
    messageData.phone,
    messageData.subject,
    messageData.message
  );

  return result.lastInsertRowid;
};

// Update message status
export const updateMessageStatus = (id, status) => {
  const stmt = db.prepare(
    "UPDATE contact_messages SET status = ? WHERE id = ?"
  );
  return stmt.run(status, id);
};

// Delete message
export const deleteMessage = (id) => {
  const stmt = db.prepare("DELETE FROM contact_messages WHERE id = ?");
  return stmt.run(id);
};

// Get message statistics
export const getMessageStats = () => {
  const total = db
    .prepare("SELECT COUNT(*) as count FROM contact_messages")
    .get();
  const unread = db
    .prepare(
      'SELECT COUNT(*) as count FROM contact_messages WHERE status = "unread"'
    )
    .get();
  const read = db
    .prepare(
      'SELECT COUNT(*) as count FROM contact_messages WHERE status = "read"'
    )
    .get();

  return {
    total: total.count,
    unread: unread.count,
    read: read.count,
  };
};
