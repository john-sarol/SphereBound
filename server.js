const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  if (!storedPassword || !storedPassword.startsWith('scrypt:')) {
    return password === storedPassword;
  }

  const [, salt, storedHash] = storedPassword.split(':');
  const hash = crypto.scryptSync(password, salt, 64);
  const storedBuffer = Buffer.from(storedHash, 'hex');
  return storedBuffer.length === hash.length && crypto.timingSafeEqual(storedBuffer, hash);
}

function publicUser(user) {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return { ...safeUser, username: user.name };
}

function logActivity(action, username, success, details = '') {
  const user = db.prepare(
    'SELECT id, email FROM users WHERE LOWER(name) = LOWER(?)'
  ).get(username);

  db.prepare(`
    INSERT INTO logs (userId, userName, email, type, action, details, status, date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    user ? user.id : null,
    username,
    user ? user.email : null,
    action,
    action,
    details,
    success ? 'success' : 'failed',
    new Date().toISOString()
  );
}

app.post('/api/register', (req, res) => {
  const name = req.body.name || req.body.username;
  const username = req.body.username || req.body.name;
  const email = req.body.email || `${username}@spherebound.local`;
  const { password } = req.body;

  if (!name || !password) {
    logActivity('register', username || 'unknown', false, 'Missing required fields');
    return res.status(400).json({ success: false, message: 'Username and password are required' });
  }

  const exists = db.prepare(
    'SELECT id FROM users WHERE LOWER(name) = LOWER(?) OR LOWER(email) = LOWER(?)'
  ).get(username, email);

  if (exists) {
    logActivity('register', username, false, 'Username or email already exists');
    return res.json({ success: false, message: 'Username or email already exists' });
  }

  const result = db.prepare(`
    INSERT INTO users (name, email, password, avatar, level, role)
    VALUES (?, ?, ?, '🧑‍🚀', 1, 'user')
  `).run(name, email, hashPassword(password));

  const newUser = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
  logActivity('register', username, true, 'Account registered');
  res.json({ success: true, message: 'Registered!', user: publicUser(newUser) });
});

app.post('/api/login', (req, res) => {
  const email = req.body.email;
  const username = req.body.username;
  const { password } = req.body;
  const user = db.prepare(`
    SELECT * FROM users
    WHERE LOWER(name) = LOWER(?) OR LOWER(email) = LOWER(?)
  `).get(username || email || '', email || '');

  if (!user || !verifyPassword(password, user.password)) {
    logActivity('login', username || email || 'unknown', false, 'Invalid credentials');
    return res.json({ success: false, message: 'Wrong username or password' });
  }

  if (!user.password.startsWith('scrypt:')) {
    db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashPassword(password), user.id);
  }

  logActivity('login', user.name, true, 'Login successful');
  res.json({ success: true, message: 'Login success!', user: publicUser(user) });
});

app.post('/api/logout', (req, res) => {
  const username = req.body.username || 'unknown';
  logActivity('logout', username, true, 'Logout successful');
  res.json({ success: true });
});

app.get('/api/profile/:id', (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.json({ success: false, message: 'User not found' });
  res.json({ success: true, user: publicUser(user) });
});

app.get('/api/activity', (req, res) => {
  const activities = db.prepare(`
    SELECT id, type AS action, userName AS username,
           CASE WHEN status = 'success' THEN 1 ELSE 0 END AS success,
           details, date AS timestamp
    FROM logs
    ORDER BY id DESC
  `).all();
  res.json(activities);
});

app.get('/api/user-discoveries/:userId', (req, res) => {
  const rows = db.prepare(
    'SELECT objectKey FROM user_discoveries WHERE userId = ?'
  ).all(req.params.userId);

  res.json({
    success: true,
    discoveries: Object.fromEntries(rows.map(row => [row.objectKey, true]))
  });
});

app.post('/api/user-discoveries', (req, res) => {
  const { userId, objectKey, sphere, topic, objectName, fact } = req.body;
  const user = db.prepare('SELECT id, name FROM users WHERE id = ?').get(userId);

  if (!user || !objectKey || !sphere || !topic || !objectName || !fact) {
    return res.status(400).json({ success: false, message: 'Valid user and discovery details are required' });
  }

  const result = db.prepare(`
    INSERT OR IGNORE INTO user_discoveries
      (userId, objectKey, sphere, topic, objectName, fact, date)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(userId, objectKey, sphere, topic, objectName, fact, new Date().toISOString());

  if (result.changes) {
    logActivity('discovery', user.name, true, `Discovered ${objectName} in ${sphere} / ${topic}`);
  }

  res.json({ success: true, discovered: true });
});

app.get('/api/discoveries', (req, res) => {
  const userId = req.query.userId || 1;
  const discoveries = db.prepare('SELECT * FROM discoveries WHERE userId = ?').all(userId);
  res.json(discoveries.map(item => ({
    id: item.id,
    title: item.title,
    description: item.description,
    image: item.image,
    unlocked: Boolean(item.unlocked),
    userId: item.userId
  })));
});

app.post('/api/discoveries/unlock', (req, res) => {
  const item = db.prepare('SELECT * FROM discoveries WHERE id = ?').get(req.body.id);
  if (item) {
    db.prepare('UPDATE discoveries SET unlocked = 1 WHERE id = ?').run(req.body.id);
  }
  res.json({ success: true, item });
});

app.get('/api/objects', (req, res) => {
  res.json(db.prepare('SELECT * FROM objects').all());
});

app.get('/api/objects/:id', (req, res) => {
  res.json(db.prepare('SELECT * FROM objects WHERE id = ?').get(req.params.id));
});

app.listen(8016, () => {
  console.log('SphereBound SQLite database running at http://localhost:8016');
});
