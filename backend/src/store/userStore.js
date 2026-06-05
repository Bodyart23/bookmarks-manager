import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../data/users.json');
const BCRYPT_ROUNDS = 10;

export class UserStoreError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, '[]', 'utf-8');
  }
}

async function readUsers() {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

async function writeUsers(users) {
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

function nextId(users) {
  const maxId = users.reduce((max, item) => Math.max(max, item.id), 0);
  return maxId + 1;
}

export function sanitizeUser(user) {
  const { passwordHash, ...safe } = user;
  return safe;
}

export async function getUserById(id) {
  const users = await readUsers();
  const user = users.find((item) => item.id === id) ?? null;
  return user ? sanitizeUser(user) : null;
}

export async function findUserByEmail(email) {
  const users = await readUsers();
  return users.find((item) => item.email === email.toLowerCase()) ?? null;
}

export async function createUser({ fullName, email, password }) {
  const users = await readUsers();
  const normalizedEmail = email.toLowerCase();

  if (users.some((item) => item.email === normalizedEmail)) {
    throw new UserStoreError('Email already registered', 409);
  }

  const user = {
    id: nextId(users),
    fullName: fullName.trim(),
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(password, BCRYPT_ROUNDS),
  };

  users.push(user);
  await writeUsers(users);
  return sanitizeUser(user);
}

export async function verifyUserPassword(user, password) {
  return bcrypt.compare(password, user.passwordHash);
}

export async function updateUserPassword(email, password) {
  const users = await readUsers();
  const normalizedEmail = email.toLowerCase();
  const index = users.findIndex((item) => item.email === normalizedEmail);

  if (index === -1) {
    throw new UserStoreError('No account found for this email', 404);
  }

  users[index].passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  await writeUsers(users);
  return sanitizeUser(users[index]);
}

export async function assertUserExistsByEmail(email) {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new UserStoreError('No account found for this email', 404);
  }
  return sanitizeUser(user);
}
