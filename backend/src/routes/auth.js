import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import {
  assertUserExistsByEmail,
  createUser,
  findUserByEmail,
  getUserById,
  sanitizeUser,
  updateUserPassword,
  UserStoreError,
  verifyUserPassword,
} from '../store/userStore.js';
import { signToken } from '../utils/jwt.js';

const router = Router();

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post('/register', async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).json({ message: 'fullName, email, and password are required' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const user = await createUser({ fullName, email, password });
    const token = signToken(user);

    res.status(201).json({ token, user });
  } catch (error) {
    if (error instanceof UserStoreError) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isValid = await verifyUserPassword(user, password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const safeUser = sanitizeUser(user);
    const token = signToken(safeUser);

    res.json({ token, user: safeUser });
  } catch (error) {
    next(error);
  }
});

router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email?.trim()) {
      return res.status(400).json({ message: 'email is required' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    await assertUserExistsByEmail(email);
    res.json({ message: 'Email verified. You can reset your password.' });
  } catch (error) {
    if (error instanceof UserStoreError) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
});

router.post('/reset-password', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    await updateUserPassword(email, password);
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    if (error instanceof UserStoreError) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
});

router.get('/me', authenticateToken, async (req, res, next) => {
  try {
    const user = await getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

export default router;
