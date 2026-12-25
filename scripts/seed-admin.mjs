// One-time setup: creates the first admin account so you have something to
// log in with. Run it once after npm install:
//
//   node scripts/seed-admin.mjs <username> <password>
//
// Once you're logged in, create further accounts from the admin Users
// page instead of running this again.
import { db } from '../server/db.js';
import { hashPassword } from '../server/auth.js';

const [, , username, password] = process.argv;

if (!username || !password) {
  console.error('Usage: node scripts/seed-admin.mjs <username> <password>');
  process.exit(1);
}
if (password.length < 8) {
  console.error('Password must be at least 8 characters.');
  process.exit(1);
}

const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
if (existing) {
  console.error(`A user named "${username}" already exists.`);
  process.exit(1);
}

const hash = await hashPassword(password);
db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run(username, hash);
console.log(`Created admin user "${username}". You can now log in at /admin/login.`);
